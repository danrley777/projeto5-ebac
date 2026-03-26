import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Contact {
  id: string;
  nomeCompleto: string;
  email: string;
  telefone: string;
}

interface ContactsState {
  contatos: Contact[];
}

const initialState: ContactsState = {
  contatos: [],
};

const contatosSlice = createSlice({
  name: 'contatos',
  initialState,
  reducers: {
    adicionarContato: (state, action: PayloadAction<Contact>) => {
      state.contatos.push(action.payload);
    },
    editarContato: (state, action: PayloadAction<Contact>) => {
      const index = state.contatos.findIndex(c => c.id === action.payload.id);
      if (index !== -1) {
        state.contatos[index] = action.payload;
      }
    },
    removerContato: (state, action: PayloadAction<string>) => {
      state.contatos = state.contatos.filter(c => c.id !== action.payload);
    },
  },
});

export const { adicionarContato, editarContato, removerContato } = contatosSlice.actions;
export default contatosSlice.reducer;
