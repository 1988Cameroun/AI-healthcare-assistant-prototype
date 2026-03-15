import HealthExplainer from "./api/health-explainer/HealthExplainer"

export default function Home() {

  return (

    <main className="min-h-screen bg-gray-50 text-gray-900">

      {/* HERO */}
    
      <section className="max-w-5xl mx-auto px-6 py-20">

        <h1 className="text-5xl font-bold mb-4">
          Idriss Tchokogue
        </h1>

        <p className="text-xl text-gray-600 mb-6">
          Platform Engineer • AI Infrastructure • Healthcare AI Systems
        </p>

        <p className="text-lg text-gray-700 max-w-2xl mb-8">
          I design scalable backend systems and infrastructure that power AI
          applications, developer platforms, and intelligent automation.
        </p>

        <div className="flex gap-4">

          <a
            href="https://github.com/1988Cameroun"
            className="px-5 py-3 bg-black text-white rounded-lg"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/idriss-tchokogue-9916081a0/"
            className="px-5 py-3 border rounded-lg"
          >
            LinkedIn
          </a>

        </div>

      </section>


      {/* ENGINEERING FOCUS */}

      <section className="bg-white py-16">

        <div className="max-w-5xl mx-auto px-6">

          <h2 className="text-3xl font-bold mb-10">
            Engineering Focus
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div>
              <h3 className="text-xl font-semibold mb-2">
                AI Infrastructure
              </h3>
              <p className="text-gray-600">
                Backend platforms that power AI applications and automation systems.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">
                Healthcare AI Prototypes
              </h3>
              <p className="text-gray-600">
                AI-assisted interfaces delivering structured medical education.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">
                Kubernetes Platforms
              </h3>
              <p className="text-gray-600">
                Multi-tenant developer platforms designed for scalable microservices.
              </p>
            </div>

          </div>

        </div>

      </section>


      {/* HEALTHCARE PROTOTYPE */}

      <section className="py-20">

        <div className="max-w-5xl mx-auto px-6">

          <h2 className="text-3xl font-bold mb-8">
            AI Healthcare Product Prototype
          </h2>

          <p className="text-lg text-gray-700 max-w-3xl mb-6">
            Prototype healthcare education interface generated using AI-assisted
            development workflows.
          </p>

          <p className="text-gray-600 max-w-3xl mb-10">
            Demonstrates how AI tools can accelerate development of patient
            education systems used in telehealth and digital healthcare platforms.
          </p>

          <ul className="list-disc ml-6 text-gray-700 mb-10">

            <li>Structured medical guidance layout</li>
            <li>Patient-friendly educational content</li>
            <li>Clinical disclaimers and safety messaging</li>

          </ul>

          <img
            src="/healthcare-demo.png"
            className="rounded-xl shadow-lg mb-12 w-full max-w-4xl"
          />

          <p className="text-sm text-gray-500 mt-3">
           Example: AI-generated patient education interface for hypertension guidance.
         </p>

        </div>

      </section>


      {/* PERSONAL STORY */}

      <section className="py-20 bg-gray-50">

        <div className="max-w-4xl mx-auto px-6">

          <h2 className="text-3xl font-bold mb-6">
            Why I Built This
          </h2>

          <p className="text-lg text-gray-700 mb-6">
            I occasionally experience elevated blood pressure myself, which made
            me curious about how patients interact with medical information online.
          </p>

          <p className="text-lg text-gray-700 mb-6">
            Many healthcare resources are either too technical or fragmented
            for patients trying to understand their condition.
          </p>

          <p className="text-lg text-gray-700">
            This prototype explores how AI-assisted development workflows can
            generate clear and structured patient education interfaces.
          </p>

        </div>

      </section>


      {/* AI DEMO */}

      <HealthExplainer />


      {/* PROJECTS */}

      <section className="bg-white py-20">

        <div className="max-w-5xl mx-auto px-6">

          <h2 className="text-3xl font-bold mb-10">
            Selected Engineering Projects
          </h2>

          <div className="space-y-10">

            <div>
              <h3 className="text-xl font-semibold">
                Kubernetes Developer Platform
              </h3>

              <p className="text-gray-600">
                Architected a multi-tenant Kubernetes platform standardizing
                networking and observability across engineering teams.
              </p>

              <p className="text-sm text-gray-500 mt-2">
                Kubernetes • Helm • Terraform • AWS
              </p>
            </div>


            <div>
              <h3 className="text-xl font-semibold">
                AWS Bitcoin Microservice
              </h3>

              <p className="text-gray-600">
                Cloud-native financial microservice integrating Bitcoin node
                infrastructure with AWS.
              </p>

              <p className="text-sm text-gray-500 mt-2">
                FastAPI • Kubernetes • Terraform • Bitcoin Core
              </p>
            </div>

          </div>

        </div>

      </section>


      {/* FOOTER */}

      <footer className="bg-gray-900 text-white py-10 text-center">

        <p>© 2026 Idriss Tchokogue</p>

      </footer>

    </main>

  )
}