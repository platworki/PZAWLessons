import { useState, type ChangeEvent } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';

interface CharacterData {
  "characterName": string,
  "race": string,
  "class": string,
  "level": number,
  "description": string,
  "isPublic": boolean
}

function CharacterForm({table, setTable}) {
  const [formData, setFormData] = useState<Partial<CharacterData>>({
    "characterName": "",
    "race": "",
    "class": "",
    "level": 1,
    "description": "",
    "isPublic": true
  });

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>){
    event.preventDefault();
    const {id, value} = event.target;

    setFormData(prev => ({
      ...prev,
      [id]: value
    }));
  }

  function handleSubmit(event: any){
    event.preventDefault();
    setTable(...table, formData);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        id='characterName'
        name='Imię postaci'
        type='text'
        value={formData.characterName}
        onChange={handleChange}
        /><br/>

      <select id='race' name='Rasa' onChange={handleChange} value={formData.race}>
        <option value="human">Człowiek</option>
        <option value="elf">Elf</option>
        <option value="dwarf">Krasnolud</option>
        <option value="orc">Ork</option>
      </select><br/>

      <select id='class' name='Klasa' onChange={handleChange} value={formData.class}>
        <option value="warrior">Wojownik</option>
        <option value="mage">Mag</option>
        <option value="archer">Łucznik</option>
      </select><br/>

      <input
        id='level'
        name='Poziom'
        min={1}
        max={100}
        type='number'
        value={formData.level}
        onChange={handleChange}/><br/>

      <textarea
        id='description'
        name='Opis'
        style={{"resize":"none"}}
        rows={6}
        cols={20}
        value={formData.description}
        onChange={handleChange}
      /><br/>

      <input
        id='isPublic'
        name='Postać publiczna'
        type='checkbox'
        checked={formData.isPublic}
        onChange={(event) => setFormData({...formData, "isPublic": event.target.checked})}
        />

      <button 
        type='submit' 
        id='submit' 
        name='Prześlij pola'>Prześlij pola</button>
    </form>
  )
}

const characterTableData : Partial<CharacterData>[] = [
  {"characterName": "abc", "race":"ab","class":"asd","description":"abc","isPublic":true,"level":100}
]

function App() {
  const [characterTable, setCharacterTable] = useState([...characterTableData]);

  return (
    <div>
      <h1>Stwórz postać RPG</h1>
      <CharacterForm table={[characterTable]} setTable={setCharacterTable}/>

      <h2>Utworzone postacie</h2>
      {characterTable.map((character) => (
        <div>
          <p>{character.characterName}</p>
          <p>{character.race}</p>
          <p>{character.class}</p>
          <p>{character.description}</p>
          <p>{character.level}</p>
          <p>{character.isPublic}</p>
        </div>
      ))}
    </div>
  )
}

export default App
