<template>
  <div class="card-jogador">
    <h3>{{ jogador.nome }}</h3>
    <p>Posição: {{ jogador.posicao }}</p>
    <p>Idade: {{ jogador.idade }}</p>
  </div>
</template>

<script>
export default {
  name: "CardJogador",

  props: {
    jogador: {
      type: Object,
      required: true
    }
  }
};
</script>