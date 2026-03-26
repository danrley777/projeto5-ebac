import styled from 'styled-components';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { removerContato } from '../store/contatosSlice';
import { Contact } from '../store/contatosSlice';

const Container = styled.div`
  margin-top: 20px;
`;

const Titulo = styled.h2`
  color: #333;
  margin-bottom: 20px;
  font-size: 24px;
`;

const ListaVazia = styled.div`
  text-align: center;
  padding: 40px;
  color: #999;
  background-color: #f5f5f5;
  border-radius: 8px;
  font-size: 16px;
`;

const ContatosList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 12px;
`;

const ContatoItem = styled.li`
  background: white;
  padding: 16px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  transition: box-shadow 0.3s ease;

  &:hover {
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
  }
`;

const ContatoInfo = styled.div`
  flex: 1;
`;

const NomeContato = styled.p`
  margin: 0 0 8px 0;
  font-weight: 600;
  color: #333;
  font-size: 16px;
`;

const InformacaoContato = styled.p`
  margin: 4px 0;
  color: #666;
  font-size: 14px;

  strong {
    color: #333;
  }
`;

const BotoesContainer = styled.div`
  display: flex;
  gap: 8px;
`;

const BotaoAcao = styled.button`
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
  }
`;

const BotaoEditar = styled(BotaoAcao)`
  background-color: #4caf50;
  color: white;

  &:hover {
    background-color: #45a049;
  }
`;

const BotaoRemover = styled(BotaoAcao)`
  background-color: #f44336;
  color: white;

  &:hover {
    background-color: #da190b;
  }
`;

interface ListaContatosProps {
  onEditarContato: (contato: Contact) => void;
}

export function ListaContatos({ onEditarContato }: ListaContatosProps) {
  const contatos = useAppSelector(state => state.contatos.contatos);
  const dispatch = useAppDispatch();

  if (contatos.length === 0) {
    return (
      <Container>
        <Titulo>Meus Contatos</Titulo>
        <ListaVazia>
          Nenhum contato adicionado ainda. Comece adicionando um novo contato!
        </ListaVazia>
      </Container>
    );
  }

  return (
    <Container>
      <Titulo>Meus Contatos ({contatos.length})</Titulo>
      <ContatosList>
        {contatos.map(contato => (
          <ContatoItem key={contato.id}>
            <ContatoInfo>
              <NomeContato>{contato.nomeCompleto}</NomeContato>
              <InformacaoContato>
                <strong>E-mail:</strong> {contato.email}
              </InformacaoContato>
              <InformacaoContato>
                <strong>Telefone:</strong> {contato.telefone}
              </InformacaoContato>
            </ContatoInfo>
            <BotoesContainer>
              <BotaoEditar onClick={() => onEditarContato(contato)}>
                Editar
              </BotaoEditar>
              <BotaoRemover onClick={() => dispatch(removerContato(contato.id))}>
                Remover
              </BotaoRemover>
            </BotoesContainer>
          </ContatoItem>
        ))}
      </ContatosList>
    </Container>
  );
}
