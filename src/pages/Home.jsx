import grafico from "../assets/grafico.png";

export default function Home() {
  return (
    <div className="bg-gray-200 py-20 flex justify-center">
      {/* HOJA */}
      <div className="w-full max-w-5xl bg-white shadow-xl border border-gray-300 rounded-xl p-4 animate-fade-in-up">
        {/* CINTILLO */}
        <section className="bg-green-200 text-center p-6 border-b">
          <p>
            Aquí se coloca el cintillo con la imagen del congreso. La
            universidad lo suministra a la empresa de impresión
          </p>
        </section>

        {/* TÍTULO */}
        <section className="text-center p-6 border-b">
          <h1 className="font-primary text-xl md:text-2xl font-bold uppercase">
            ESTRATEGIAS DIDÁCTICAS INTERDISCIPLINARES MEDIADAS POR LAS TIC PARA
            EL DESARROLLO DE HABILIDADES EN EXPRESIÓN ORAL
          </h1>

          <div className="mt-4 text-sm">
            <p>Sánchez Motta Lina Marcela</p>
            <p>Universidad UMECIT - Panamá</p>
            <p>linasanchez@umecit.edu.pa</p>
            <a href="https://orcid.org/0000-0002-2604-2917" className="text-blue-600 underline">
              https://orcid.org/0000-0002-2604-2917
            </a>
          </div>
        </section>

        {/* INTRODUCCIÓN */}
        <section className="p-6 border-b">
          <h2 className="font-primary font-bold text-center mb-2">
            INTRODUCCIÓN
          </h2>
          <p className="text-justify text-sm">
            La investigación, “Estrategias didácticas interdisciplinares medidas
            por las TIC para el desarrollo de habilidades en expresión oral en
            estudiantes de educación media de zona rural”, se desarrolló en el
            municipio de Pitalito-Huila, Colombia. Es de tipo aplicado, con
            diseño explicativo secuencial y enfoque mixto, con una población de
            40 estudiantes, correspondiente al 100% de grados décimo y undécimo.
            Este estudio aporta al conocimiento en cuanto a la operatividad
            pedagógica en prácticas de aula desde estrategias pedagógicas y
            didácticas por las necesidades de aprendizaje, para que el
            estudiante adquiera métodos y estrategias pertinentes que potencien
            la posibilidad de superar el bajo nivel de expresión oral; Lo
            anterior, desde aportes teóricos de la mayéutica socrática y la
            peripatética de Aristóteles, en donde la práctica de la oralidad no
            es sólo la del salón sino la que se da fuera de él en el pasillo, el
            campo, el parque, el camino y contextos de sus realidades.
          </p>
        </section>

        {/* LÍNEA */}
        <section className="p-4 border-b">
          <p>
            <span className="font-bold">LÍNEA DE INVESTIGACIÓN:</span> Educación
            y Sociedad
          </p>
        </section>

        {/* METODOLOGÍA */}
        <section className="p-6 border-b">
          <h2 className="font-primary font-bold text-center mb-4">
            ASPECTOS METODOLÓGICOS
          </h2>

          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="text-sm text-justify">
              <p>
                La investigación filosóficamente se orienta desde el
                pragmatismo, el método se centra en la observación secuencial
                con el desarrollo del proyecto denominado: “Escuela filosofante
                desde el arte, la interdisciplinariedad y la conversación” con
                un enfoque mixto y de triangulación. El desarrollo metodológico
                se llevó a cabo en cuatro momentos como los muestra la figura.
              </p>
            </div>

            <div className="flex justify-center w-full">
              <img 
                src={grafico} 
                alt="Gráfico de metodología" 
                className="w-full max-w-md h-auto object-contain"
              />
            </div>
          </div>
        </section>

        {/* RESULTADOS */}
        <section className="p-6 border-b overflow-x-auto">
          <h2 className="font-primary font-bold text-center mb-4">
            RESULTADOS
          </h2>

          <table className="w-full text-xs border border-black border-collapse">
            <thead>
              <tr className="bg-gray-200">
                <th className="border p-2 bg-gray-200 text-center">Variable</th>
                <th className="border p-2 bg-gray-200 text-center">Dimensiones</th>
                <th className="border p-2 bg-gray-200 text-center">Aplicación</th>
                <th className="border p-2 bg-gray-200 text-center">Acciones</th>
                <th className="border p-2 bg-gray-200 text-center">Justificación</th>
              </tr>
            </thead>
            <tbody>
              {/* INDEPENDIENTE */}
              <tr>
                <td className="border p-2 font-bold align-top">
                  INDEPENDIENTE
                </td>
                <td className="border p-2 align-top">
                  1. Estrategia intervención individual dirigida a grupos.
                  <br />
                  2. Estrategia grupal de expresión oral.
                  <br />
                  3. Estrategia artístico-dialogante de la expresión oral.
                </td>
                <td className="border p-2 align-top">
                  1. Desarrollo de estrategias didácticas de intervención oral
                  individual dirigidas a grupos mediadas por TIC.
                  <br />
                  2. Desarrollo de estrategias grupales de intervención oral
                  mediadas por TIC.
                  <br />
                  3. Desarrollo de estrategias artístico-dialogantes de
                  expresión oral mediadas por TIC.
                </td>
                <td className="border p-2 align-top">
                  1. Discurso elocuente del estudiante. Competencias en
                  oratoria.
                  <br />
                  2. Centro literario sobre obras reconocidas de la literatura
                  universal.
                  <br />
                  3. Obras de teatro sobre temas cotidianos.
                </td>
                <td className="border p-2 align-top">
                  1. Fomento de la capacidad discursiva oral de los estudiantes.
                  <br />
                  2. Desarrollo de la capacidad argumentativa e interpretativa
                  para la expresión oral.
                  <br />
                  3. Desarrollo de la provocación oral mediada por evocaciones
                  artísticas.
                </td>
              </tr>

              {/* INTERVINIENTE */}
              <tr>
                <td className="border p-2 font-bold align-top">
                  INTERVINIENTE
                </td>
                <td className="border p-2 align-top">
                  1. Herramientas tecnológicas
                  <br />
                  2. Redes sociales
                </td>
                <td className="border p-2 align-top">
                  1. Desarrollo de estrategias FILOSOFANTES que provoquen
                  oralidad bajo la mediación de las TIC.
                  <br />
                  2. Apropiación de plataformas digitales de interacción.
                </td>
                <td className="border p-2 align-top">
                  1. Mayéutica secuencial de moralejas extraídas de la mitología
                  universal.
                  <br />
                  2. Manejo de grupos de WhatsApp, canal de YouTube y clases
                  Google Meet.
                </td>
                <td className="border p-2 align-top">
                  1. Desarrollo del discernimiento previo para la expresión oral
                  asertiva, pertinente y objetiva.
                  <br />
                  2. Se reconoce las redes sociales como una oportunidad para
                  interlocutar, intercambiar ideas y conocer nuevas personas.
                </td>
              </tr>

              {/* DEPENDIENTE */}
              <tr>
                <td className="border p-2 font-bold align-top">DEPENDIENTE</td>
                <td className="border p-2 align-top">
                  1. Eventos que enaltezcan la tradición oral en la cultura
                  rural.
                  <br />
                  2. Currículo de lengua castellana orientado a la oralidad.
                </td>
                <td className="border p-2 align-top">
                  1. Se desarrollaron conversatorios para el reconocimiento del
                  territorio, fiestas tradicionales, costumbres y entorno.
                  <br />
                  2. Presentar estándares básicos de competencia y derechos
                  básicos de aprendizaje.
                </td>
                <td className="border p-2 align-top">
                  1. Se determinó el eje temático para generar opiniones,
                  conceptos, interpretaciones, reconocimiento y lectura de su
                  contexto.
                  <br />
                  2. Conceptualizar y transversalizar estándares básicos y DBA
                  en clase para generar intervenciones dialógicas y discursivas,
                  con manejo apropiado de matices de la voz, criterios éticos,
                  culturales y científicos.
                </td>
                <td className="border p-2 align-top">
                  1. En los eventos culturales se dio la oportunidad de
                  convivir, participar, interlocutar, escuchar y ser escuchados
                  frente a tradiciones del contexto.
                  <br />
                  2. Los estudiantes lograron adquirir estrategias lingüísticas,
                  artísticas, tecnológicas, filosóficas y disciplinares en
                  lengua castellana que les permitió desarrollar habilidades en
                  expresión oral.
                </td>
              </tr>
            </tbody>
          </table>
        </section>

        {/* CONCLUSIÓN */}
        <section className="p-6">
          <h2 className="font-primary font-bold text-center mb-2">
            CONCLUSIÓN
          </h2>
          <p className="text-sm text-justify">
            El uso de estrategias curriculares mediadas por las TIC, permitió
            visibilizar el nivel de apropiación de la expresión oral en
            estudiantes de educación media, permitiendo operativizar las
            prácticas de aula en función de conocer métodos y estrategias, para
            que el estudiante aprenda a desarrollarlas en sus contextos reales y
            de la vida cotidiana; de manera elocuente y critica.
          </p>
        </section>
      </div>
    </div>
  );
}
