<template>
    <div>
        <form @submit.prevent=consultarCep()>
            <h1>Consulta CEP</h1>
            <label>CEP    </label>
            <input v-model="cep" type="text"  placeholder="informe o cep desejado" /><br><br>
            <button type="submit">Consultar Cep</button><br><br>
            <cardCep v-if="resposta" :cep="resposta"/>
            <button type="button" @click=limparCampos() v-if="cep || resposta">Limpar campos</button>
        </form> 
    </div>
</template>
<script>
import axiosInstance from '../services/axiosInstance.js'
import cardCep from '../components/cardCep.vue'
export default{
    
    name:"ConsultaCepView",
    
    data(){
        return{
            cep:"",
            resposta:""
        
        }; 
    },
    methods:{
        async consultarCep(){
            try{
                const resp=await axiosInstance.get(this.cep+"/json/");
                if(resp.data.erro){
                    this.resposta="CEP não encontrado";
                    return;
                }
                this.resposta=resp.data;

            }
            catch{
                this.resposta="Erro ao consultar o CEP."
            }
        },
        limparCampos(){
            this.cep="";
            this.resposta="";
        }
    },

    components:{
        cardCep
    }
};
</script>