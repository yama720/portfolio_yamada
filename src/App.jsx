import './App.css';
import Firstview from './components/Firstview';
import navList from './components/navigationList';
import Header from './components/Header';
import ListItem from './components/Listitem';
import LogoImg from './components/Logo';
import MainArea from './components/mainArea';
import Navigation from './components/Navigation';
import Section from './components/Section';
import SectionItem from './components/Sectionitem';
import ScImage01 from './assets/sectionImg01.jpg';
import ScImage02 from './assets/sectionImg02.jpg';
import ScImage03 from './assets/sectionImg03.jpg';

function App() {
  return (
    <>
      <Header>
        <LogoImg />
        <Navigation src={navList} />
      </Header>

      <MainArea>
        <Firstview />
        <Section>
          <SectionItem imgItem={ScImage02} imgAlt="青空" imgClass="sky" />
          <SectionItem imgItem={ScImage03} imgAlt="夕空" imgClass="sky" />
          <SectionItem imgItem={ScImage01} imgAlt="星空" imgClass="sky" />
        </Section>
      </MainArea>
    </>
  );
}

export default App;
