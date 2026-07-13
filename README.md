# 🤖 Kometa AI Course Generator

Sistema inteligente para la generación automática de cursos mediante Inteligencia Artificial.

Este proyecto fue desarrollado como solución al reto técnico de **Kometa**, permitiendo crear cursos completos a partir de una descripción proporcionada por el usuario.

---

# 🚀 Características

- ✅ Generación automática de cursos mediante IA (Groq + Llama 3.3 70B)
- ✅ Creación automática de módulos
- ✅ Generación del contenido completo de cada módulo
- ✅ Generación de imágenes mediante IA
- ✅ Podcast utilizando síntesis de voz del navegador
- ✅ Exportación del curso en PDF
- ✅ Exportación del curso en formato JSON
- ✅ Copiar curso al portapapeles
- ✅ Publicación del curso
- ✅ Historial de cursos generados
- ✅ Estadísticas de cursos creados
- ✅ Interfaz moderna desarrollada en React

---

# 🛠 Tecnologías utilizadas

## Frontend

- React
- Vite
- Axios
- jsPDF
- CSS3

## Backend

- FastAPI
- Python
- Groq API
- Llama 3.3 70B Versatile

---

# 📂 Arquitectura del proyecto

```
kometa-ai-challenge
│
├── backend
│   ├── app
│   │   ├── routes
│   │   ├── services
│   │   ├── models
│   │   ├── config.py
│   │   └── main.py
│   │
│   └── requirements.txt
│
├── frontend
│   ├── src
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   │
│   └── package.json
│
└── README.md
```

---

# ⚙ Instalación

## 1. Clonar el repositorio

```bash
git clone https://github.com/usuario/kometa-ai-challenge.git
```

---

## 2. Backend

Entrar al backend

```bash
cd backend
```

Crear entorno virtual

```bash
python -m venv venv
```

Activar entorno

Windows

```bash
venv\Scripts\activate
```

Instalar dependencias

```bash
pip install -r requirements.txt
```

Crear un archivo `.env` o configurar la variable:

```
GROQ_API_KEY=TU_API_KEY
```

Ejecutar FastAPI

```bash
uvicorn app.main:app --reload
```

---

## 3. Frontend

Entrar al frontend

```bash
cd frontend
```

Instalar dependencias

```bash
npm install
```

Ejecutar

```bash
npm run dev
```

---

# 🧠 Funcionamiento

El usuario escribe un tema.

Ejemplo:

```
Curso de Python para principiantes
```

La aplicación envía la solicitud al backend.

El backend consulta el modelo **Llama 3.3 70B** utilizando la API de Groq.

La IA devuelve un JSON estructurado con:

- título
- descripción
- objetivo
- módulos

Posteriormente el usuario puede generar el contenido detallado de cada módulo.

---

# 📄 Funcionalidades implementadas

## Generación de cursos

La IA construye automáticamente un curso completo.

---

## Desarrollo de módulos

Cada módulo puede expandirse para mostrar:

- contenido
- ejemplo
- ejercicio
- resumen

---

## Imagen generada por IA

Cada curso muestra una imagen relacionada con el tema generado automáticamente.

---

## Podcast

El curso puede reproducirse mediante síntesis de voz del navegador.

---

## Exportación PDF

Genera un documento PDF que incluye:

- información del curso
- módulos
- contenido
- ejercicios
- ejemplos
- resumen

---

## Exportación JSON

Permite descargar el curso completo en formato JSON.

---

## Historial

Los cursos generados se almacenan localmente mediante LocalStorage.

---

## Publicación

Los cursos pueden marcarse como publicados para su consulta posterior.

---

## Estadísticas

La aplicación muestra:

- número de cursos creados
- número de módulos generados

---

# 📸 Capturas

Se pueden incluir capturas de:

- Pantalla principal
- Curso generado
- Desarrollo de módulos
- Imagen IA
- Podcast
- PDF
- Historial

---

# 🔥 Retos encontrados

Durante el desarrollo se presentaron diversos desafíos técnicos:

- Integración entre React y FastAPI.
- Comunicación mediante Axios.
- Manejo de respuestas JSON generadas por IA.
- Exportación dinámica de contenido a PDF.
- Generación de contenido bajo demanda.
- Persistencia local utilizando LocalStorage.

Cada uno de estos retos fue resuelto mediante pruebas iterativas y ajustes en la arquitectura del proyecto.

---

# 💡 Mejoras futuras

- Integración con Moodle.
- Autenticación de usuarios.
- Base de datos PostgreSQL.
- Publicación real de cursos.
- Generación de podcasts mediante servicios TTS.
- Evaluaciones automáticas.
- Seguimiento del progreso del estudiante.
- Panel administrativo.

---

# 👨‍💻 Autor

Desarrollado por **Andrés Mora**

Reto Técnico — **Kometa AI**