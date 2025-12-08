import './CardVaca.css';

type CardVacaProps = {
  id: number;
  nome: string;
  raca: string;
  peso: string;
  idade: number;
  preco: string;
  imagem: string;
  isFavorito: boolean;
  onToggleFavorito: (id: number) => void;
}

function CardVaca({ id, nome, raca, peso, idade, preco, imagem, isFavorito, onToggleFavorito}: CardVacaProps) {
  return (
    <div className="card-vaca">
      <div className="card-imagem">
        <img src={imagem} alt={nome} />
      </div>
      <div className="card-info">
        <p><strong>Nome:</strong> {nome}</p>
        <p><strong>Raça:</strong> {raca}</p>
        <p><strong>Peso:</strong> {peso}</p>
        <p><strong>Idade:</strong> {idade}</p>
        <p><strong>Preço:</strong> {preco}</p>
      </div>

      <button className="btn-favorito" onClick={() => onToggleFavorito(id)}>
        {isFavorito ? '❤️ Favorito' : '🤍 Favoritar'}
      </button>

      <button className="btn-comprar">Comprar</button>
    </div>
  );
}

export default CardVaca;
