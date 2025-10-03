import { Layout } from './components/Layout';


function App() {
  return (
    <>
      <Layout>
        <h1>Faça o login</h1>
        <label htmlFor='emailImput'>
          Email
        </label>
        <input id='emailImput' type='email'/>

        <label htmlFor="passwordImput">
          Senha
        </label>
        <input id="passwordImput" type='password'/>
        <button>
          Entrar
        </button>
      </Layout>

    </>
  );
}

export default App;
