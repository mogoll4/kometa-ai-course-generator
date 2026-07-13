import { useState } from "react";
import axios from "axios";
import { jsPDF } from "jspdf";
import "./App.css";

function App() {

  const [prompt, setPrompt] = useState("");
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [moduleContent, setModuleContent] = useState({});
  const [courseImage, setCourseImage] = useState("");
const [playing, setPlaying] = useState(false);

  async function generateCourse() {

    if (!prompt.trim()) return;

    setLoading(true);

    try {

      const response = await axios.post(
        "http://127.0.0.1:8000/ai/generate",
        {
          prompt,
        }
      );

      const generatedCourse = {
  ...response.data.response,
  createdAt: new Date().toLocaleString()
};

setCourse(generatedCourse);
setCourseImage(
  `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}`
);
const history = JSON.parse(localStorage.getItem("courseHistory")) || [];

history.unshift(generatedCourse);

localStorage.setItem(
  "courseHistory",
  JSON.stringify(history.slice(0, 10))
);
      setModuleContent({});

    } catch (error) {

      console.error(error);
      alert("Error generando el curso");

    }

    setLoading(false);

  }

  async function getModuleContent(moduleTitle) {

    try {

      const response = await axios.post(
        "http://127.0.0.1:8000/ai/module",
        {
          prompt: moduleTitle,
        }
      );

      setModuleContent((prev) => ({
        ...prev,
        [moduleTitle]: response.data.response,
      }));

    } catch (error) {

      console.error(error);
      alert("Error cargando contenido");

    }

  }

  function publishCourse() {

    if (!course) return;

    localStorage.setItem(
      "publishedCourse",
      JSON.stringify(course)
    );

    alert("✅ Curso publicado correctamente");

  }

 async function downloadPDF() {

  if (!course) return;

  const allModules = { ...moduleContent };

  // Genera automáticamente el contenido faltante
  for (const module of course.modules) {

    if (!allModules[module.title]) {

      const response = await axios.post(
        "http://127.0.0.1:8000/ai/module",
        {
          prompt: module.title,
        }
      );

      allModules[module.title] = response.data.response;

    }

  }

  // Actualiza el estado para que también aparezca en pantalla
  setModuleContent(allModules);

  const doc = new jsPDF();

  let y = 20;

  function addText(text, size = 11) {

    doc.setFontSize(size);

    const lines = doc.splitTextToSize(text || "", 180);

    lines.forEach((line) => {

      if (y > 280) {
        doc.addPage();
        y = 20;
      }

      doc.text(line, 15, y);
      y += 7;

    });

    y += 4;

  }

  addText(course.title, 20);

  addText(course.description);

  addText("OBJETIVO", 15);

  addText(course.objective);

  course.modules.forEach((module, index) => {

    addText(`MÓDULO ${index + 1}`, 16);

    addText(module.title, 14);

    addText(module.description);

    const detail = allModules[module.title];

    addText("Contenido", 13);
    addText(detail.content);

    addText("Ejemplo", 13);
    addText(detail.example);

    addText("Ejercicio", 13);
    addText(detail.exercise);

    addText("Resumen", 13);
    addText(detail.summary);

  });

  doc.save(`${course.title}.pdf`);

}
  function exportJSON() {

    if (!course) return;

    const json = JSON.stringify(course, null, 2);

    const blob = new Blob(
      [json],
      {
        type: "application/json",
      }
    );

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;
    a.download = "curso.json";

    a.click();

    URL.revokeObjectURL(url);

  }

  function copyCourse() {

    if (!course) return;

    navigator.clipboard.writeText(
      JSON.stringify(course, null, 2)
    );

    alert("📋 Curso copiado al portapapeles");

  }
  const history =
  JSON.parse(localStorage.getItem("courseHistory")) || [];

const totalCourses = history.length;

const totalModules = history.reduce(
  (sum, course) => sum + course.modules.length,
  0
);

function playPodcast() {

  if (!course) return;

  window.speechSynthesis.cancel();

  const speech = new SpeechSynthesisUtterance();

  speech.lang = "es-ES";

  speech.rate = 1;

  speech.pitch = 1;

  speech.text =
    `${course.title}. ` +
    `${course.description}. ` +
    `Objetivo: ${course.objective}.`;

  setPlaying(true);

  speech.onend = () => {
    setPlaying(false);
  };

  window.speechSynthesis.speak(speech);

}

  return (

    <div className="container">

      <div className="hero">

        <div className="stats">

  <div className="card">
    <h2>{totalCourses}</h2>
    <p>Cursos generados</p>
  </div>

  <div className="card">
    <h2>{totalModules}</h2>
    <p>Módulos creados</p>
  </div>

</div>

        <h1>🤖 Kometa AI Course Generator</h1>

        <p>
          Genera cursos completos mediante Inteligencia Artificial
        </p>

      </div>

      <div className="generator">

        <textarea
          placeholder="Ejemplo: Curso de Python para principiantes..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />

        <button
          onClick={generateCourse}
          disabled={loading}
        >
          {loading ? "🤖 Generando curso..." : "🚀 Generar Curso"}
        </button>

        {course && (

          <>
            <button
              className="publish"
              onClick={publishCourse}
            >
              📤 Publicar Curso
            </button>

            <button
  className="pdf"
  onClick={downloadPDF}
>
  📄 Descargar PDF Completo
</button>

            <button
              className="json"
              onClick={exportJSON}
            >
              📦 Exportar JSON
            </button>

            <button
              className="copy"
              onClick={copyCourse}
            >
              📋 Copiar Curso
            </button>
          </>
          

        )}
        <button
  className="podcast"
  onClick={playPodcast}
>
  {playing ? "🔊 Reproduciendo..." : "🎙 Generar Podcast"}
</button>

      </div>

      {course && (

        <div className="course">

          <h2>{course.title}</h2>

          <p>{course.description}</p>

          <div className="objective">

            {courseImage && (

<div className="image-section">

<h3>🖼 Imagen generada por IA</h3>

<img
  src={courseImage}
  alt={course.title}
/>

</div>

)}

            <h3>🎯 Objetivo</h3>

            <p>{course.objective}</p>

          </div>

          <h3>📚 Módulos</h3>

          <div className="modules">

            {course.modules.map((module, index) => (

              <div
                className="module"
                key={index}
              >

                <div className="module-number">
                  {index + 1}
                </div>

                <div className="module-info">

                  <h4>{module.title}</h4>

                  <p>{module.description}</p>

                  <button
                    className="secondary"
                    onClick={() => getModuleContent(module.title)}
                  >
                    📖 Ver contenido
                  </button>

                  {moduleContent[module.title] && (

                    <div className="module-content">

                      <h4>📖 Contenido</h4>
                      <p>{moduleContent[module.title].content}</p>

                      <h4>💡 Ejemplo</h4>
                      <p>{moduleContent[module.title].example}</p>

                      <h4>📝 Ejercicio</h4>
                      <p>{moduleContent[module.title].exercise}</p>

                      <h4>✅ Resumen</h4>
                      <p>{moduleContent[module.title].summary}</p>

                    </div>

                  )}

                </div>

              </div>

            ))}

          </div>

        </div>

      )}

      {localStorage.getItem("publishedCourse") && (

        <div className="published">

          <h2>📚 Último curso publicado</h2>

          <p>
            {
              JSON.parse(
                localStorage.getItem("publishedCourse")
              ).title
            }
          </p>

        </div>

      )}

      {history.length > 0 && (

<div className="history">

<h2>🕘 Historial de Cursos</h2>

{history.map((item,index)=>(

<div className="history-item" key={index}>

<h4>{item.title}</h4>

<p>{item.description}</p>

<small>
📅 {item.createdAt}
</small>

<button
className="secondary"
onClick={()=>{

setCourse(item);
setModuleContent({});

}}
>
Abrir Curso
</button>

</div>

))}

</div>

)}

    </div>

  );

}

export default App;