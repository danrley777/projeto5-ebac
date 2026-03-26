import { useState } from 'react';
import styled from 'styled-components';
import { FormularioContato } from './components/FormularioContato';
import { ListaContatos } from './components/ListaContatos';
import { Contact } from './store/contatosSlice';

const AppContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 40px 20px;
`;

const ContentWrapper = styled.div`
  max-width: 800px;
  margin: 0 auto;
  background: white;
  padding: 40px;
  border-radius: 12px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
`;

const Titulo = styled.h1`
  color: #333;
  text-align: center;
  margin-bottom: 10px;
  font-size: 32px;
`;

const Subtitulo = styled.p`
  color: #666;
  text-align: center;
  margin-bottom: 30px;
  font-size: 16px;
`;

function App() {
  const [contatoEditando, setContatoEditando] = useState<Contact | null>(null);

  const handleEditarContato = (contato: Contact) => {
    setContatoEditando(contato);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelarEdicao = () => {
    setContatoEditando(null);
  };

  return (
    <AppContainer>
      <ContentWrapper>
        <Titulo>📱 Lista de Contatos</Titulo>
        <Subtitulo>Gerenciador de contatos com React e Redux</Subtitulo>

        <FormularioContato
          contatoEditando={contatoEditando}
          onCancelarEdicao={handleCancelarEdicao}
        />

        <ListaContatos onEditarContato={handleEditarContato} />
      </ContentWrapper>
    </AppContainer>
  );
}

export default App;
