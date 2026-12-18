import os
from dotenv import load_dotenv
from google import genai

load_dotenv()
api_key = os.getenv("GEMINI_API_KEY")

if not api_key:
    print("Error: .env file mein GEMINI_API_KEY nahi mili.")
    exit()

client = genai.Client(api_key=api_key)

print("Chatbot ready. Band karne ke liye 'exit' likhein.\n")

while True:
    user_input = input("Aap: ").strip()
    if user_input.lower() == "exit":
        print("Bye!")
        break
    if not user_input:
        continue
    try:
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=user_input,
        )
        print("Bot:", response.text, "\n")
    except Exception as e:
        print("Error:", e, "\n")