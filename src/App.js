import './App.css';
import Banner from './Components/Banner/Banner';
import NavBar from './Components/NavBar/NavBar';
import RowPost from './Components/RowPosts/RowPost';

function App() {
  return (
    <div className="App">
      <NavBar />
      <Banner />
      <RowPost title='Netflix Originals' />
      <RowPost title='Action' isSmall />
      <RowPost title='Comedy' isSmall />
      <RowPost title='Horror' isSmall />
      <RowPost title='Romance' isSmall />
    </div>
  );
}

export default App;
