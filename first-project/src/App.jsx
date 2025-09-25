 import  Navbar from "./componets/Navbar";
 import Footer from "./componets/Footer";
 import Card from './componets/Card'
function App() {
 
  return (
    <>
<Navbar/>

<main>
  this is my sites main content
</main>
     
    <div className="cards">
      <Card  title="This is title1" Description="This a Description of this card1" />
      <Card  title="This is title2" Description="This a Description of this card2" />
      <Card  title="This is title3" Description="This a Description of this card3" />
      <Card  title="This is title4" Description="This a Description of this card4" />
      <Card  title="This is title5" Description="This a Description of this card5" />
    
    </div>
      <Footer/>
    </>
  )
}

export default App
