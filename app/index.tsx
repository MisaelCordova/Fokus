
import { useCallback, useEffect, useRef, useState } from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { ActionButton } from "./components/actionsButton";
import { Button } from "./components/button";
import { IconPause, IconPlay } from "./components/icons";
import { Timer } from "./components/timer";

interface IPomodoro{
  id: string,
  texto: string,
  valorInicial:number,
  imagem: NodeRequire,
}

export default function Index() {

  const pomodoro = [
    {
      id: 'focus',
      texto: 'Foco',
      valorInicial: 25 * 60 * 1000,
      imagem: require('../assets/images/Imagemfoco.png')
    },
    {
      id: 'short',
      texto: 'Pausa curta',
      valorInicial: 5 * 60 * 1000,
      imagem: require('../assets/images/pausacurta.png')
    },
    {
      id: 'long',
      texto: 'Pausa longa',
      valorInicial: 15 * 60 * 1000,
      imagem: require('../assets/images/pausalonga.png')
    },
  ]

  const [tipoTimer, setTipoTimer] = useState(pomodoro[0]);

  const [tempoRestante, setTempoRestante ] = useState(pomodoro[0].valorInicial);
  const [rodando, setRodando] = useState<boolean>(false);
  const horarioInicioRef = useRef<number>(null);
  const restanteAntesDaPausaRef = useRef<number>(pomodoro[0].valorInicial);

  function selecionaAction (novotipo:IPomodoro){
      setTipoTimer(novotipo);
      setTempoRestante(novotipo.valorInicial);
      restanteAntesDaPausaRef.current = novotipo.valorInicial;
  }

  const calcularTempoRestante = useCallback(() => {
      if( !rodando || horarioInicioRef.current === null) return restanteAntesDaPausaRef.current;

      const decorrido =  Date.now() - horarioInicioRef.current,
            restante  = restanteAntesDaPausaRef.current - decorrido;
      
      return Math.max(restante, 0);
  }, [rodando])

  function iniciar() {
    if (rodando || tempoRestante <=0) return;

    horarioInicioRef.current = Date.now();
    setRodando(true);
      
  }

  function pausar() {
    const restanteAtual = calcularTempoRestante();
    restanteAntesDaPausaRef.current = restanteAtual;
    setTempoRestante(restanteAtual);

    horarioInicioRef.current = null;
    setRodando(false);

  }
  
  useEffect(()=>{
    let interval: ReturnType<typeof setInterval> | null = null;
    if (rodando){
     interval = setInterval(()=>{
        const restanteAtual = calcularTempoRestante();
        setTempoRestante(restanteAtual);
        
        if (restanteAtual <= 0) {
          if (interval) clearInterval(interval);
            restanteAntesDaPausaRef.current = 0;
            horarioInicioRef.current = null;
            setRodando(false)
        }
        
      }, 100)
    }
    return () => {
      if(interval) clearInterval(interval);
    };

  },[rodando, calcularTempoRestante])

  function mudaTimer() {
    if (rodando) {
      return pausar();
    } 
    iniciar();
  
  } 

  return (
    <View style={styles.container}>
      <Image source={tipoTimer.imagem}/>
      <View style={styles.actions}>
      <View style={styles.header}>
        {pomodoro.map(p=>
            <ActionButton key={p.valorInicial} texto={p.texto} onPress={() => selecionaAction(p)} selecao={tipoTimer.id === p.id}/>
        )}
      </View>
        <Timer tempoRestante={tempoRestante}/>
        <Button 
          onPress={mudaTimer} 
          texto= {rodando ?  "Pausar" : "Começar"}
          icone={rodando? <IconPause/> : <IconPlay />}
          />
      </View>
      <View style={styles.footer}>
        <Text style={styles.text}>Projeto fictício e sem fins comerciais.</Text>
        <Text style={styles.text}>Desenvolvido por Misael e Desing por alura.</Text>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    backgroundColor: "#001938",
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap:40
  },
  actions:{
    borderRadius: 24,
    alignItems: "center",
    gap:32,
    padding:24,
    backgroundColor: '#14448080',
    borderColor: '#144480',
    borderWidth: 2
  },
  header:{
    flexDirection: 'row',
    gap:8,
  },
  btnsHeader:{
    backgroundColor:"#144480",
    padding: 8,
    borderRadius: 8
  },
  text:{
    color:"#fff",
  },
  textBtnComecar:{
    fontSize: 18,
    fontWeight: 'bold'
  },
  footer : {
    alignItems:'center'
  }
});
