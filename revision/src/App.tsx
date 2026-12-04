import {useState} from 'react';
import 'bootstrap/dist/css/bootstrap.css';

function CharacterForm(){
  const [isOpen, setIsOpen] = useState(false);
  const [error, seterror] = useState(["Podaj Prawidłową nazwe - Nazwa Pusta, Wybierz Rase, Wybierz Klase, Podaj Poziom"]);
  const [publicznosc, setPublicznosc] = useState(true);
  const [race, setRace] = useState('');
  const [klasa, setKlasa] = useState('');
  const [name, setName] = useState('');
  const[poziom, setPoziom] = useState(0);

  const[opis,setOpis] = useState('');
  const dlugość_opisu = opis.length;

  function validate(){
    const temp = [];
    if(name.length < 3 && name.length >20){
      temp.push("Podaj Prawidłową nazwe");
    }
    if (race == "") {
      temp.push("Wybierz Rase");
    }
    if (klasa == "") {
      temp.push("Wybierz Klase");
    }
    if(poziom < 0 && poziom > 100){
      temp.push("Podaj Prawidłowy Poziom");
    }
    if (name == "") {
      temp.push("Podaj Poziom")
    }
    if (opis.length > 200) {
      temp.push("Zkróć Opis")
    }

    seterror(temp);
  }
  function Przesyl(){
    if (error.length == 0) {
    return(
      setIsOpen(true)
    );
  }
  }
  function wykaz(){
    return(
      <div className='card bg-light'>
        <h3 >Imię: {name}</h3>
        <br />
        <h3>Rasa: {race}</h3>
        <br />
        <h3>Klasa: {klasa}</h3>
        <br />
        <h3>Poziom: {poziom}</h3>
        <br />
        <h3>Opis:</h3>
        <br />
        <p>{opis}</p>
        <h3>{publicznosc ? "Publiczna" : "Prywatna"}</h3>
      </div>
    );
  }
  return(
    <div>
      <form onSubmit={(e) => {e.preventDefault(); Przesyl();}}>
        <label htmlFor="name">Nazwa Postaci</label>
        <br />
        <input type="text" name="Nazwa Postaci" id="name" value={name} onChange={(e)=> { setName(e.target.value), validate()} }/>
        <br />
        <label htmlFor="Rasa">Rasa</label>
        <br />
        <select name="Rasa" id="Rasa" value={race} onChange={(e) => {setRace(e.target.value),validate()}}>
          <option value="">Wybierz Postać:</option>
          <option value="Człowiek">Człowiek</option>
          <option value="Elf">Elf</option>
          <option value="Krasnolud">Krasnolud</option>
          <option value="Ork">Ork</option>
        </select>
        <br />
        <label htmlFor="Klasa">Klasa</label>
        <br />
        <select name="Klasa" id="Klasa" value={klasa} onChange={(e) => {setKlasa(e.target.value), validate()}}>
          <option value="">Wybierz Klase:</option>
          <option value="Wojownik">Wojownik</option>
          <option value="Mag">Mag</option>
          <option value="Łucznik">Łucznik</option>
        </select>
        <br />
        <label htmlFor="Poziom">Poziom</label>
        <br />
        <input type="number" value={poziom} name="Poziom" id="Poziom" onChange={(e)=> {setPoziom(Number(e.target.value)), validate()}}/>
        <br />
        <label htmlFor="Opis">Opis</label>
        <br />
        <textarea name="Opis" value={opis} id="Opis" onChange={(e)=> {setOpis(e.target.value), validate()}}></textarea>
        <br />
        <p>{dlugość_opisu}/200</p>
        <br />
        <label htmlFor="publicznosc">Postać publiczna</label>
        <br />
        <input type="checkbox" name="publicznosc" id="publicznosc" checked={publicznosc} onChange={(e)=> setPublicznosc(e.target.checked)}/>
        <br />
        <button type="submit">Prześlij</button>
      </form>
      <br />
      <br />
      <p>{isOpen ? wykaz() : ""}</p>
      <p>{error.map(er => <>{er} <br /></>)}</p>
    </div>
  );
}

function App() {
  return (
    <div className="container">
      <CharacterForm></CharacterForm>
    </div>
  );
}
export default App