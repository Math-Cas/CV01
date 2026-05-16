import "./App.css";

function App() {
  return (
    <div className="app">
      <header className="hero">
        <h1>Matheus Henrique Casaro Guimarães</h1>
        <p>ADS em andamento</p> 
      </header>

      <div className="container-grid">


        <div className="card">
          <h2>Sobre Mim</h2>

          <p>
            Estudante de Análise e Desenvolvimento de Sistemas no IFSP,
            atualmente no 2º semestre, buscando oportunidade na área de
            tecnologia.
          </p>

          <p>
            Interesse em suporte técnico, desenvolvimento web,
            testes de software e análise de sistemas.
          </p>
        </div>


        <div className="card">
          <h2>Tecnologias</h2>

          <ul>
            <li>HTML</li>
            <li>CSS</li>
            <li>JavaScript</li>
            <li>React JS</li>
            <li>Pacote Office</li>
          </ul>
        </div>

        <div className="card">
          <h2>Habilidades</h2>

          <ul>
            <li>Resolução de problemas</li>
            <li>Raciocínio lógico</li>
            <li>Trabalho em equipe</li>
            <li>Aprendizado contínuo</li>
            <li>Proatividade</li>
          </ul>
        </div>


        <div className="card">
          <h2>Projetos</h2>

          <div className="item">
            <h3>Site para Microempresa</h3>

            <p>
              Projeto acadêmico desenvolvido com HTML e JavaScript
              voltado para centralização de pedidos e apresentação
              da empresa.
            </p>
          </div>
        </div>


        <div className="card">
          <h2>Experiência</h2>

          <div className="item">
            <h3>Funerária Motta</h3>

            <span>Auxiliar Administrativo (2025 - Atual)</span>

            <p>
              Organização de processos internos, controle de dados
              e apoio administrativo utilizando Excel.
            </p>
          </div>

          <div className="item">
            <h3>Correios</h3>

            <span>Jovem Aprendiz (2024 - 2025)</span>

            <p>
              Controle de informações logísticas, conferência
              de dados e apoio operacional.
            </p>
          </div>
        </div>


        <div className="card">
          <h2>Formação</h2>

          <div className="item">
            <h3>IFSP</h3>
            <p>Análise e Desenvolvimento de Sistemas</p>
          </div>

          <div className="item">
            <h3>SENAI</h3>
            <p>Assistente de Logística</p>
          </div>

          <div className="item">
            <h3>CATEC</h3>
            <p>Excel Avançado</p>
          </div>
        </div>

      </div>

      <footer className="footer">
        <a
          href="https://github.com/Math-Cas"
          target="_blank"
        >
          GitHub
        </a>

        <a
          href="https://linkedin.com/in/matheuscasarog"
          target="_blank"
        >
          LinkedIn
        </a>
      </footer>
    </div>
  );
}

export default App;