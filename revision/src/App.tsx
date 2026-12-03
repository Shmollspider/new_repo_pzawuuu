import {useState} from 'react';
import 'bootstrap/dist/css/bootstrap.css';

function CharacterForm(){
  const [isOpen, setIsOpen] = useState(false);
  const [publicznosc, setPublicznosc] = useState(true);
  const [race, setRace] = useState('');
  const [klasa, setKlasa] = useState('');
  const [name, setName] = useState('');
  const[poziom, setPoziom] = useState('');

  const[opis,setOpis] = useState('');
  const dlugość_opisu = opis.length;

  function Przesyl(){
    return(
      setIsOpen(true)
    );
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
        <input type="text" name="Nazwa Postaci" id="name" value={name} required minLength={3} maxLength={20} onChange={(e)=> setName(e.target.value)}/>
        <br />
        <label htmlFor="Rasa">Rasa</label>
        <br />
        <select name="Rasa" id="Rasa" value={race} onChange={(e) => setRace(e.target.value)} required>
          <option value="">Wybierz Postać:</option>
          <option value="Człowiek">Człowiek</option>
          <option value="Elf">Elf</option>
          <option value="Krasnolud">Krasnolud</option>
          <option value="Ork">Ork</option>
        </select>
        <br />
        <label htmlFor="Klasa">Klasa</label>
        <br />
        <select name="Klasa" id="Klasa" value={klasa} onChange={(e) => setKlasa(e.target.value)} required>
          <option value="">Wybierz Klase:</option>
          <option value="Wojownik">Wojownik</option>
          <option value="Mag">Mag</option>
          <option value="Łucznik">Łucznik</option>
        </select>
        <br />
        <label htmlFor="Poziom">Poziom</label>
        <br />
        <input type="number" value={poziom} name="Poziom" id="Poziom" min={1} max={100} required onChange={(e)=> setPoziom(e.target.value)}/>
        <br />
        <label htmlFor="Opis">Opis</label>
        <br />
        <textarea name="Opis" value={opis} id="Opis" maxLength={200} onChange={(e)=> setOpis(e.target.value)}></textarea>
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