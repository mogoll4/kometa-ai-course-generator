import json
from groq import Groq
from app.config import GROQ_API_KEY

client = Groq(api_key=GROQ_API_KEY)


def ask_groq(prompt: str):

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {
                "role": "system",
                "content": """
Eres un diseñador instruccional experto.

SIEMPRE responde únicamente en formato JSON válido.

La estructura debe ser exactamente esta:

{
    "title":"",
    "description":"",
    "objective":"",
    "modules":[
        {
            "title":"",
            "description":""
        }
    ]
}

No escribas markdown.
No escribas explicaciones.
No uses ```json.
Devuelve solamente el JSON.
"""
            },
            {
                "role": "user",
                "content": prompt
            }
        ],
        temperature=0.7,
        max_tokens=2048
    )

    print("=== CURSO GENERADO ===")
    print(response.choices[0].message.content)

    return json.loads(response.choices[0].message.content)


def generate_module_content(title: str):

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {
                "role": "system",
                "content": """
Eres un profesor experto.

Responde únicamente con un JSON válido.

La estructura debe ser exactamente:

{
    "content":"",
    "example":"",
    "exercise":"",
    "summary":""
}

No escribas markdown.
No escribas explicaciones.
No uses ```json.
Devuelve únicamente el JSON.
"""
            },
            {
                "role": "user",
                "content": f"Desarrolla completamente el módulo: {title}"
            }
        ],
        temperature=0.7,
        max_tokens=2048
    )

    print("=== CONTENIDO DEL MÓDULO ===")
    print(response.choices[0].message.content)

    return json.loads(response.choices[0].message.content)