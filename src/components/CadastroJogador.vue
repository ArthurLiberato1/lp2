<template>
  <h1>Cadastro de jogador</h1>
    <form class="formulario" @submit.prevent="cadastrarJogador">
      <label>Nome:</label>
      <input v-model="nome" type="text" placeholder="Nome do jogador"/><br><br>
      <label>Posição:</label>
      <input v-model="posicao" type="text" placeholder="Posição do jogador"/> <br><br>
      <label>Idade:</label>
      <input v-model="idade" type="number" placeholder="Idade do jogador"/> <br><br>
      <button type="submit">Cadastrar jogador</button>
    </form>
  <div class="preview">
  <h3>Pré-visualização</h3>

  <p v-if="nome">Nome: {{ nome }}</p>
  <p v-if="posicao">Posição: {{ posicao }}</p>
  <p v-if="idade">Idade: {{ idade }}</p>

  <h3 v-if="jogadores.length>0">Jogadores cadastrados</h3>
  <p v-if="jogadores.length===0">Nenhum jogador cadastrado ainda.</p>
  
  <CardJogador
        v-for="(jogador, index) in jogadores"
        :key="index"
        :jogador="jogador"
      />

 
  <button v-if="nome || posicao || idade"  type="button" @click="limparCampos()">limpar campos</button>
  <p v-if="mensagem">{{mensagem}}</p>
  </div>
</template>

<script>
import CardJogador from "./cardJogador.vue";
export default {
  name: "CadastroJogador",

  components:{
    CardJogador
  },

  data() {
    return {
      nome: "",
      posicao:"",
      idade: "",
      mensagem:"",
      jogadores: []
    };
  },

  methods:{
    cadastrarJogador(){
      this.jogadores.push({
        nome:this.nome,
        posicao:this.posicao,
        idade:this.idade
      });
    },
    limparCampos(){
      this.nome="";
      this.posicao="";
      this.idade="";
      this.mensagem="Campos limpos";
    }
  }

};
</script>

