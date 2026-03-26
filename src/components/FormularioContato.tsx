import { useState, ChangeEvent, FormEvent, useEffect } from 'react';
import styled from 'styled-components';
import { useAppDispatch } from '../store/hooks';
import { adicionarContato, editarContato } from '../store/contatosSlice';
import { Contact } from '../store/contatosSlice';

const FormContainer = styled.form`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 20px;
  background-color: #f5f5f5;
  border-radius: 8px;
  margin-bottom: 30px;
  max-width: 500px;
`;

const Input = styled.input`
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;

  &:focus {
    outline: none;
    border-color: #6200ea;
    box-shadow: 0 0 0 3px rgba(98, 0, 234, 0.1);
  }
`;

const ButtonContainer = styled.div`
  display: flex;
  gap: 10px;
`;

const Button = styled.button`
  flex: 1;
  padding: 10px 20px;
  background-color: #6200ea;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: #5200d5;
  }

  &:disabled {
    background-color: #ccc;
    cursor: not-allowed;
  }
`;

const CancelButton = styled(Button)`
  background-color: #999;

  &:hover {
    background-color: #777;
  }
`;

const Label = styled.label`
  font-weight: 600;
  color: #333;
  margin-bottom: 4px;
`;

const FieldWrapper = styled.div`
  display: flex;
  flex-direction: column;
`;

interface FormularioContatoProps {
  contatoEditando?: Contact | null;
  onCancelarEdicao?: () => void;
}

export function FormularioContato({ contatoEditando, onCancelarEdicao }: FormularioContatoProps) {
  const dispatch = useAppDispatch();
  const [formData, setFormData] = useState({
    nomeCompleto: '',
    email: '',
    telefone: '',
  });

  useEffect(() => {
    if (contatoEditando) {
      setFormData({
        nomeCompleto: contatoEditando.nomeCompleto,
        email: contatoEditando.email,
        telefone: contatoEditando.telefone,
      });
    } else {
      setFormData({
        nomeCompleto: '',
        email: '',
        telefone: '',
      });
    }
  }, [contatoEditando]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.nomeCompleto || !formData.email || !formData.telefone) {
      alert('Por favor, preencha todos os campos');
      return;
    }

    if (contatoEditando) {
      dispatch(
        editarContato({
          id: contatoEditando.id,
          nomeCompleto: formData.nomeCompleto,
          email: formData.email,
          telefone: formData.telefone,
        })
      );
      onCancelarEdicao?.();
    } else {
      dispatch(
        adicionarContato({
          id: Date.now().toString(),
          nomeCompleto: formData.nomeCompleto,
          email: formData.email,
          telefone: formData.telefone,
        })
      );
    }

    setFormData({
      nomeCompleto: '',
      email: '',
      telefone: '',
    });
  };

  return (
    <FormContainer onSubmit={handleSubmit}>
      <FieldWrapper>
        <Label htmlFor="nomeCompleto">Nome Completo</Label>
        <Input
          id="nomeCompleto"
          type="text"
          name="nomeCompleto"
          value={formData.nomeCompleto}
          onChange={handleChange}
          placeholder="Ex: João Silva"
        />
      </FieldWrapper>

      <FieldWrapper>
        <Label htmlFor="email">E-mail</Label>
        <Input
          id="email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Ex: joao@example.com"
        />
      </FieldWrapper>

      <FieldWrapper>
        <Label htmlFor="telefone">Telefone</Label>
        <Input
          id="telefone"
          type="tel"
          name="telefone"
          value={formData.telefone}
          onChange={handleChange}
          placeholder="Ex: (11) 99999-9999"
        />
      </FieldWrapper>

      <ButtonContainer>
        <Button type="submit">
          {contatoEditando ? 'Atualizar Contato' : 'Adicionar Contato'}
        </Button>
        {contatoEditando && (
          <CancelButton type="button" onClick={onCancelarEdicao}>
            Cancelar
          </CancelButton>
        )}
      </ButtonContainer>
    </FormContainer>
  );
}
