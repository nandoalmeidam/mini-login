import { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  Alert, StyleSheet, KeyboardAvoidingView, Platform
} from 'react-native';

export default function App() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [senhaConfirm, setSenhaConfirm] = useState('');
  const [senhaVisivel, setSenhaVisivel] = useState(false);
  const [senhaVisivelConfirma, setSenhaVisivelConfirma] = useState(false);
  const [ loginSucesso, setLoginSucesso] = useState(false);
  const [erros, setErros] = useState({});
  const validar = () => {
    const novosErros = {};
    if (!email.includes('@')) novosErros.email = 'E-mail inválido';
    if (senha.length < 6) novosErros.senha = 'Senha deve ter mínimo 6 caracteres';
    if (senhaConfirm != senha) novosErros.senhaConfirm = 'A senha deve ser igual';
    setErros(novosErros);
    return Object.keys(novosErros).length === 0;
  };
  const handleLogin = () => {
    if (validar()) {
      setLoginSucesso(true);

      Alert.alert(
        'Login realizado!', `Bem-vindo, ${nome}! 🎉`,
        [
          {
            text: 'OK',
            onPress: () => setLoginSucesso(false),
          },
        ]
      );
    }
  };
  const resetarCampos = () => {
    setNome('');
    setEmail('');
    setSenha('');
    setSenhaConfirm('');
    setErros({});
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <Text style={styles.titulo}>🔐 Login</Text>

       <View style={styles.nomeContainer}>
        <TextInput
          placeholder="Qual é o seu nome?"
          value={nome}
          onChangeText={setNome}
          style={styles.inputNome}
        />
      </View>

      <TextInput
        placeholder="E-mail"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        style={styles.input}
      />

      {erros.email && <Text style={styles.erro}>{erros.email}</Text>}

      <View style={styles.senhaContainer}>
        <TextInput
          placeholder="Senha"
          value={senha}
          onChangeText={setSenha}
          secureTextEntry={!senhaVisivel}
          style={[styles.input, { flex: 1, marginBottom: 0 }]}
        />
        <Text
          onPress={() => setSenhaVisivel(!senhaVisivel)}
          style={styles.olho}
        >
          {senhaVisivel ? '🙈' : '👁️'}
        </Text>
      </View>
        <Text>Confirme a sua Senha</Text>

        <View style={styles.senhaContainer}>
        <TextInput
          placeholder="Confirmar Senha"
          value={senhaConfirm}
          onChangeText={setSenhaConfirm}
          secureTextEntry={!senhaVisivelConfirma}
          style={[styles.input, { flex: 1, marginBottom: 0 }]}
        />
        <Text
          onPress={() => setSenhaVisivelConfirma(!senhaVisivelConfirma)}
          style={styles.olho}
        >
          {senhaVisivelConfirma ? '🙈' : '👁️'}
        </Text>
        </View>
      {erros.senha && <Text style={styles.erro}>{erros.senha}</Text>}
      {erros.senhaConfirm && <Text style={styles.erro}>{erros.senhaConfirm}</Text>}

      <TouchableOpacity
        style={[
          styles.botao,
          loginSucesso && { backgroundColor: '#2ecc71' } // verde
        ]}
        onPress={handleLogin}
      >
        <Text style={styles.botaoTexto}>Entrar</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botaoReset} onPress={resetarCampos}>
        <Text style={styles.botaoResetTexto}>Resetar</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1, justifyContent: 'center',
    padding: 24, backgroundColor: '#f5f5f5',
  },
  nomeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    marginBottom: 8,
    paddingHorizontal: 14,
  },
  titulo: {
    fontSize: 32, fontWeight: 'bold',
    textAlign: 'center', marginBottom: 32, color: '#333',
  },
  input: {
    backgroundColor: '#fff', borderWidth: 1, borderColor: '#ddd',
    borderRadius: 10, padding: 14, marginBottom: 8, fontSize: 16,
  },
    inputNome: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 14,
},
  senhaContainer: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#fff', borderWidth: 1, borderColor: '#ddd',
    borderRadius: 10, marginBottom: 8,
  },
  olho: { padding: 14, fontSize: 20 },
  erro: { color: 'red', marginBottom: 8, marginLeft: 4 },
  botao: {
    backgroundColor: '#6c47ff', borderRadius: 10,
    padding: 16, marginTop: 16, alignItems: 'center',
  },
  botaoTexto: { color: '#fff', fontSize: 18, fontWeight: 'bold', },
  botaoReset: { backgroundColor: '#e74c3c', borderRadius: 10, padding: 16, marginTop: 10, alignItems: 'center',  },
  botaoResetTexto: {color: '#fff', fontSize: 16, fontWeight: 'bold', },
});