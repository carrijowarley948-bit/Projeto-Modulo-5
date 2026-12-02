
function Item({ corte, onDelete }) {
  return (
    <li>
      <h3>{corte.nome}</h3>
      <p>Animal: {corte.animal}</p>
      <p>Tempo de preparação: {corte.horas} horas</p>
      <button onClick={() => onDelete(corte.id)}>Apagar</button>
    </li>
  );
}

export default Item;
