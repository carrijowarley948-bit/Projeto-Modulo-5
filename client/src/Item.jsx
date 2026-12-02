
function Item({ corte }) {
  return (
    <li>
      <h3>{corte.nome}</h3>
      <p>Animal: {corte.animal}</p>
      <p>Tempo de preparação: {corte.horas} horas</p>
    </li>
  );
}

export default Item;
