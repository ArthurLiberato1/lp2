<template>
    <h3>Dados do endereço</h3>
    <p>Cep: {{cep.cep}}</p>
    <p>Logradouro: {{cep.logradouro}}</p>
    <p>Bairro:{{cep.bairro}}</p>
    <p>Cidade: {{cep.localidade}}</p>
    <p>UF: {{cep.uf}}</p>
    <p>Estado: {{cep.estado}}</p>
    <p>DDD: {{cep.ddd}}</p>
</template>

<script>
export default {

  name: "CardCep",

  props: {
    cep: {
      type: Object,
      required: true
    }
  }
};


</script>