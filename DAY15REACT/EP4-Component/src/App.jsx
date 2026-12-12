
import Header from './components/Header'
import Footer from './components/Footer';
import Content  from './components/Content';

function App() {
  
  let user = "Deepika";

  return (
    <>
      <Header user= {user}/>
      <Footer user="Javascript"/>

      <Content />
    </>
  )
}

export default App;
