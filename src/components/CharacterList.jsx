import CharacterCard from './CharacterCard.jsx'

export default function CharacterList({ characters }) {
  if (characters.length === 0) {
    return <p className="message">Нічого не знайдено</p>
  }

  return (
    <div className="grid">
      {characters.map((character) => (
        <CharacterCard key={character.id} character={character} />
      ))}
    </div>
  )
}
