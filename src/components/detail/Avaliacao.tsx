type AvaliacaoProps = {
  nome: string;
  nota: string;
};

const Avaliacao = ({ nome, nota }: AvaliacaoProps) => {
  return (
    <div className="text-left lg:text-center">
      <h4 className="text-[19px] lg:text-[24px] medium pb-3">{nome}</h4>
      <div className="text-[19px] lg:text-[24px] medium text-theme">{nota}</div>
    </div>
  );
};

export default Avaliacao;
