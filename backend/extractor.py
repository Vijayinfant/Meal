import requests
from bs4 import BeautifulSoup
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import PromptTemplate
from langchain_core.output_parsers import PydanticOutputParser
from schemas import RecipeCreate
import os
from dotenv import load_dotenv

load_dotenv()

def scrape_url(url: str) -> str:
    response = requests.get(url, headers={"User-Agent": "Mozilla/5.0"})
    response.raise_for_status()
    soup = BeautifulSoup(response.text, 'html.parser')
    
    # Remove script and style elements
    for script_or_style in soup(["script", "style"]):
        script_or_style.decompose()

    # Get text and clean up whitespace
    text = soup.get_text(separator=' ')
    lines = (line.strip() for line in text.splitlines())
    chunks = (phrase.strip() for line in lines for phrase in line.split("  "))
    return '\n'.join(chunk for chunk in chunks if chunk)

def extract_recipe_data(html_content: str, url: str) -> RecipeCreate:
    llm = ChatGoogleGenerativeAI(model="gemini-1.5-pro", google_api_key=os.getenv("GOOGLE_API_KEY"))
    
    parser = PydanticOutputParser(pydantic_object=RecipeCreate)
    
    template = """
    You are an expert chef and nutritionist. Extract structured recipe data from the following raw text content scraped from a recipe blog.
    
    URL: {url}
    
    Raw Content:
    {content}
    
    {format_instructions}
    
    Requirements:
    - Ingredients should be split into quantity, unit, and item.
    - Difficulty should be 'easy', 'medium', or 'hard'.
    - Generate a realistic nutritional estimate if not clearly provided.
    - Provide 3 helpful ingredient substitutions.
    - Group the shopping list by standard grocery categories (pantry, produce, dairy, meat, etc.).
    - Suggest 3 related recipes that pair well.
    """
    
    prompt = PromptTemplate(
        template=template,
        input_variables=["content", "url"],
        partial_variables={"format_instructions": parser.get_format_instructions()}
    )
    
    chain = prompt | llm | parser
    
    # We might need to truncate content if it's too long for the LLM context
    # but Gemini 1.5 Pro has a large context window.
    result = chain.invoke({"content": html_content[:20000], "url": url})
    return result
