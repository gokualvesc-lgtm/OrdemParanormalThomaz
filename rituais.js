/* Ficha Ordem Paranormal: dados dos rituais (rituais.js), criado por DiogoSk
   Texto condensado a partir do resumo do livro v1.3 fornecido. Para casos específicos, vale o livro. */
window.RITUAIS_DADOS = [
{
"nome": "Amaldiçoar Arma",
"elem": "Conhecimento",
"circ": 1,
"ex": {
"Execução": "padrão",
"Alcance": "toque",
"Alvo": "1 arma corpo a corpo ou pacote de munição",
"Duração": "cena"
},
"desc": [
"A arma causa +1d6 de dano de Conhecimento."
],
"disc": {
"pe": 2,
"t": "aumenta para +2d6. Requer 2º círculo.",
"circ": 2,
"af": false
},
"ver": {
"pe": 5,
"t": "aumenta para +4d6. Requer 3º círculo e afinidade.",
"circ": 3,
"af": true
}
},
{
"nome": "Compreensão Paranormal",
"elem": "Conhecimento",
"circ": 1,
"ex": {
"Execução": "padrão",
"Alcance": "toque",
"Alvo": "1 ser ou objeto",
"Duração": "cena",
"Resistência": "Vontade anula em alvos involuntários"
},
"desc": [
"Permite compreender idiomas humanos desconhecidos ao tocar textos, gravações ou objetos com informações. Também permite comunicar-se com pessoas como se compartilhassem um idioma. Ao tocar animais ou seres não inteligentes, permite compreender sentimentos básicos."
],
"disc": {
"pe": 2,
"t": "alcance curto e alvos escolhidos. Requer 2º círculo.",
"circ": 2,
"af": false
},
"ver": {
"pe": 5,
"t": "permite falar, entender e escrever qualquer idioma humano. Requer 3º círculo.",
"circ": 3,
"af": false
}
},
{
"nome": "Enfeitiçar",
"elem": "Conhecimento",
"circ": 1,
"ex": {
"Execução": "padrão",
"Alcance": "curto",
"Alvo": "1 pessoa",
"Duração": "cena",
"Resistência": "Vontade anula"
},
"desc": [
"Torna o alvo prestativo, fazendo-o interpretar suas palavras e ações da maneira mais favorável. Você recebe +10 em Diplomacia contra ele. Alvos hostis ou em combate recebem +5 no teste de resistência. Uma ação hostil sua ou de seus aliados encerra o efeito."
],
"disc": null,
"ver": null
},
{
"nome": "Perturbação",
"elem": "Conhecimento",
"circ": 1,
"ex": {
"Execução": "padrão",
"Alcance": "curto",
"Alvo": "1 pessoa",
"Duração": "1 rodada",
"Resistência": "Vontade anula"
},
"desc": [
"Você dá uma ordem que o alvo deve ouvir. Escolha: Fugir, Largar um item, Parar, Sentar-se ou Vir até você. O alvo tenta obedecer no próprio turno."
],
"disc": {
"pe": 2,
"t": "pode causar 3d8 de dano de Conhecimento e deixar o alvo abalado por uma rodada.",
"circ": 0,
"af": false
},
"ver": {
"pe": 5,
"t": "pode afetar até cinco seres ou ordenar que ataquem outro alvo. Requer 3º círculo e afinidade.",
"circ": 3,
"af": true
}
},
{
"nome": "Ouvir os Sussurros",
"elem": "Conhecimento",
"circ": 1,
"ex": {
"Execução": "completa",
"Alcance": "pessoal",
"Alvo": "você",
"Duração": "instantânea"
},
"desc": [
"Você faz uma pergunta sobre um acontecimento que está prestes a ocorrer na mesma cena. O mestre rola 1d6 em segredo: resultados de 2 a 6 fornecem uma resposta; resultado 1 causa falha, com resposta “não”."
],
"disc": {
"pe": 2,
"t": "permite perguntar sobre algo que pode acontecer até um dia no futuro. Requer 2º círculo.",
"circ": 2,
"af": false
},
"ver": {
"pe": 5,
"t": "permite fazer uma pergunta por rodada durante cinco rodadas. Requer 3º círculo.",
"circ": 3,
"af": false
}
},
{
"nome": "Tecer Ilusão",
"elem": "Conhecimento",
"circ": 1,
"ex": {
"Execução": "padrão",
"Alcance": "médio",
"Efeito": "até quatro cubos de 1,5m",
"Duração": "cena",
"Resistência": "Vontade desacredita"
},
"desc": [
"Cria uma ilusão visual ou sonora simples. Não produz cheiros, texturas ou temperaturas na versão básica. Seres e objetos atravessam a ilusão sem sofrer dano."
],
"disc": {
"pe": 2,
"t": "aumenta para oito cubos e duração sustentada. Permite combinar imagens e sons, criar sons complexos, odores e sensações térmicas e táteis. Requer 2º círculo.",
"circ": 2,
"af": false
},
"ver": {
"pe": 5,
"t": "cria uma ilusão de perigo mortal que pode causar 6d6 de dano de Conhecimento por rodada a quem acreditar nela. Requer 3º círculo.",
"circ": 3,
"af": false
}
},
{
"nome": "Terceiro Olho",
"elem": "Conhecimento",
"circ": 1,
"ex": {
"Execução": "padrão",
"Alcance": "pessoal",
"Alvo": "você",
"Duração": "cena"
},
"desc": [
"Permite enxergar auras paranormais em alcance longo e identificar seu elemento e poder aproximado. Também permite descobrir, usando uma ação de movimento, se alguém visível em alcance médio possui poderes paranormais ou conjura rituais."
],
"disc": {
"pe": 2,
"t": "duração de um dia.",
"circ": 0,
"af": false
},
"ver": {
"pe": 5,
"t": "permite enxergar seres e objetos invisíveis como formas translúcidas.",
"circ": 0,
"af": false
}
},
{
"nome": "Amaldiçoar Arma",
"elem": "Energia",
"circ": 1,
"ex": {
"Execução": "padrão",
"Alcance": "toque",
"Alvo": "arma corpo a corpo ou pacote de munição",
"Duração": "cena"
},
"desc": [
"A arma causa +1d6 de dano de Energia."
],
"disc": {
"pe": 2,
"t": "+2d6. Requer 2º círculo.",
"circ": 2,
"af": false
},
"ver": {
"pe": 5,
"t": "+4d6. Requer 3º círculo e afinidade.",
"circ": 3,
"af": true
}
},
{
"nome": "Amaldiçoar Tecnologia",
"elem": "Energia",
"circ": 1,
"ex": {
"Execução": "padrão",
"Alcance": "toque",
"Alvo": "1 acessório ou arma de fogo",
"Duração": "cena"
},
"desc": [
"O item recebe uma modificação à sua escolha."
],
"disc": {
"pe": 2,
"t": "recebe duas modificações. Requer 2º círculo.",
"circ": 2,
"af": false
},
"ver": {
"pe": 5,
"t": "recebe três modificações. Requer 3º círculo e afinidade.",
"circ": 3,
"af": true
}
},
{
"nome": "Coincidência Forçada",
"elem": "Energia",
"circ": 1,
"ex": {
"Execução": "padrão",
"Alcance": "curto",
"Alvo": "1 ser",
"Duração": "cena"
},
"desc": [
"O alvo recebe +2 em testes de perícia."
],
"disc": {
"pe": 2,
"t": "afeta aliados escolhidos. Requer 2º círculo.",
"circ": 2,
"af": false
},
"ver": {
"pe": 5,
"t": "afeta aliados escolhidos e concede +5. Requer 3º círculo e afinidade.",
"circ": 3,
"af": true
}
},
{
"nome": "Eletrocussão",
"elem": "Energia",
"circ": 1,
"ex": {
"Execução": "padrão",
"Alcance": "curto",
"Alvo": "1 ser ou objeto",
"Duração": "instantânea",
"Resistência": "Fortitude reduz à metade"
},
"desc": [
"Causa 3d6 de dano de eletricidade e deixa o alvo vulnerável por uma rodada. Contra objetos eletrônicos, causa o dobro do dano e ignora resistência."
],
"disc": {
"pe": 2,
"t": "dispara uma linha de 30m que causa 6d6 de Energia. Requer 2º círculo.",
"circ": 2,
"af": false
},
"ver": {
"pe": 5,
"t": "dispara relâmpagos contra alvos escolhidos, causando 8d6 de Energia em cada. Requer 3º círculo.",
"circ": 3,
"af": false
}
},
{
"nome": "Embaralhar",
"elem": "Energia",
"circ": 1,
"ex": {
"Execução": "padrão",
"Alcance": "pessoal",
"Alvo": "você",
"Duração": "cena"
},
"desc": [
"Cria três cópias ilusórias suas e concede +6 na Defesa. Cada ataque que errar destrói uma cópia e reduz o bônus em 2."
],
"disc": {
"pe": 2,
"t": "cinco cópias e +10 na Defesa. Requer 2º círculo.",
"circ": 2,
"af": false
},
"ver": {
"pe": 5,
"t": "oito cópias e +16 na Defesa. Quando uma cópia desaparece, o atacante fica ofuscado por uma rodada. Requer 3º círculo.",
"circ": 3,
"af": false
}
},
{
"nome": "Luz",
"elem": "Energia",
"circ": 1,
"ex": {
"Execução": "padrão",
"Alcance": "curto",
"Alvo": "1 objeto",
"Duração": "cena",
"Resistência": "Vontade anula"
},
"desc": [
"O objeto emite luz colorida em um raio de 9m, sem produzir calor."
],
"disc": {
"pe": 2,
"t": "cria quatro esferas luminosas que podem ser movimentadas. Requer 2º círculo.",
"circ": 2,
"af": false
},
"ver": {
"pe": 5,
"t": "a luz passa a ser semelhante à solar, concedendo bônus de Vontade aos aliados e ofuscando inimigos. Requer 3º círculo.",
"circ": 3,
"af": false
}
},
{
"nome": "Polarização Caótica",
"elem": "Energia",
"circ": 1,
"ex": {
"Execução": "padrão",
"Alcance": "curto",
"Alvo": "você",
"Duração": "sustentada",
"Resistência": "Vontade anula"
},
"desc": [
"Escolha Atrair, para puxar objetos metálicos pequenos, ou Repelir, para receber resistência 5 contra danos balístico, corte, impacto e perfuração."
],
"disc": {
"pe": 2,
"t": "libera uma descarga magnética que arremessa objetos próximos, causando dano conforme o tamanho e tipo deles.",
"circ": 0,
"af": false
},
"ver": {
"pe": 5,
"t": "permite movimentar um ser ou objeto de até 10 espaços por até 9m. Um ser pode resistir com Vontade.",
"circ": 0,
"af": false
}
},
{
"nome": "Amaldiçoar Arma",
"elem": "Morte",
"circ": 1,
"ex": {
"Execução": "padrão",
"Alcance": "toque",
"Alvo": "arma corpo a corpo ou pacote de munição",
"Duração": "cena"
},
"desc": [
"A arma causa +1d6 de dano de Morte."
],
"disc": {
"pe": 2,
"t": "+2d6. Requer 2º círculo.",
"circ": 2,
"af": false
},
"ver": {
"pe": 5,
"t": "+4d6. Requer 3º círculo e afinidade.",
"circ": 3,
"af": true
}
},
{
"nome": "Cicatrização",
"elem": "Morte",
"circ": 1,
"ex": {
"Execução": "padrão",
"Alcance": "toque",
"Alvo": "1 ser",
"Duração": "instantânea"
},
"desc": [
"Recupera 3d8+3 PV, mas envelhece o alvo em um ano."
],
"disc": {
"pe": 2,
"t": "cura 5d8+5 PV. Requer 2º círculo.",
"circ": 2,
"af": false
},
"ver": {
"pe": 9,
"t": "alcance curto, afeta seres escolhidos e cura 7d8+7 PV. Requer 4º círculo e afinidade com Morte.",
"circ": 4,
"af": true
}
},
{
"nome": "Consumir Manancial",
"elem": "Morte",
"circ": 1,
"ex": {
"Execução": "padrão",
"Alcance": "pessoal",
"Alvo": "você",
"Duração": "instantânea"
},
"desc": [
"Absorve uma pequena quantidade de energia vital do ambiente e recebe 3d6 PV temporários, que desaparecem no final da cena."
],
"disc": {
"pe": 2,
"t": "recebe 6d6 PV temporários. Requer 2º círculo.",
"circ": 2,
"af": false
},
"ver": {
"pe": 5,
"t": "drena seres vivos em uma esfera de 6m, causando 3d6 de dano de Morte e recebendo PV temporários iguais ao dano total causado. Requer 3º círculo e afinidade.",
"circ": 3,
"af": true
}
},
{
"nome": "Decadência",
"elem": "Morte",
"circ": 1,
"ex": {
"Execução": "padrão",
"Alcance": "toque",
"Alvo": "1 ser",
"Duração": "instantânea",
"Resistência": "Fortitude reduz à metade"
},
"desc": [
"Causa 2d8+2 de dano de Morte."
],
"disc": {
"pe": 2,
"t": "causa 3d8+3, sem resistência, e pode ser combinado com um ataque corpo a corpo.",
"circ": 0,
"af": false
},
"ver": {
"pe": 5,
"t": "causa 8d8+8 em uma explosão de 6m de raio. Requer 3º círculo.",
"circ": 3,
"af": false
}
},
{
"nome": "Definhar",
"elem": "Morte",
"circ": 1,
"ex": {
"Execução": "padrão",
"Alcance": "curto",
"Alvo": "1 ser",
"Duração": "cena",
"Resistência": "Fortitude parcial"
},
"desc": [
"Deixa o alvo fatigado. Se resistir, fica vulnerável."
],
"disc": {
"pe": 2,
"t": "deixa exausto; se resistir, fica fatigado. Requer 2º círculo.",
"circ": 2,
"af": false
},
"ver": {
"pe": 5,
"t": "afeta até cinco seres. Requer 3º círculo e afinidade com Morte.",
"circ": 3,
"af": true
}
},
{
"nome": "Espirais da Perdição",
"elem": "Morte",
"circ": 1,
"ex": {
"Execução": "padrão",
"Alcance": "curto",
"Alvo": "1 ser",
"Duração": "cena"
},
"desc": [
"O alvo sofre –1 dado em testes de ataque."
],
"disc": {
"pe": 2,
"t": "penalidade de –2 dados. Requer 2º círculo.",
"circ": 2,
"af": false
},
"ver": {
"pe": 8,
"t": "penalidade de –2 dados e afeta seres escolhidos. Requer 3º círculo.",
"circ": 3,
"af": false
}
},
{
"nome": "Nuvem de Cinzas",
"elem": "Morte",
"circ": 1,
"ex": {
"Execução": "padrão",
"Alcance": "curto",
"Efeito": "nuvem de 6m de raio e 6m de altura",
"Duração": "cena"
},
"desc": [
"Cria uma nuvem que dificulta a visão. Seres próximos recebem camuflagem leve e, a partir de 3m, camuflagem total."
],
"disc": {
"pe": 2,
"t": "permite escolher seres que enxergam através da nuvem. Requer 2º círculo.",
"circ": 2,
"af": false
},
"ver": {
"pe": 5,
"t": "reduz o deslocamento dos seres na nuvem para 3m e impõe –2 em ataques. Requer 3º círculo.",
"circ": 3,
"af": false
}
},
{
"nome": "Amaldiçoar Arma",
"elem": "Sangue",
"circ": 1,
"ex": {
"Execução": "padrão",
"Alcance": "toque",
"Alvo": "arma corpo a corpo ou pacote de munição",
"Duração": "cena"
},
"desc": [
"A arma causa +1d6 de dano de Sangue."
],
"disc": {
"pe": 2,
"t": "+2d6. Requer 2º círculo.",
"circ": 2,
"af": false
},
"ver": {
"pe": 5,
"t": "+4d6. Requer 3º círculo e afinidade.",
"circ": 3,
"af": true
}
},
{
"nome": "Arma Atroz",
"elem": "Sangue",
"circ": 1,
"ex": {
"Execução": "padrão",
"Alcance": "toque",
"Alvo": "1 arma corpo a corpo",
"Duração": "sustentada"
},
"desc": [
"Concede +2 em ataques e +1 na margem de ameaça."
],
"disc": {
"pe": 2,
"t": "bônus de +5 em ataques. Requer 2º círculo.",
"circ": 2,
"af": false
},
"ver": {
"pe": 5,
"t": "+5 em ataques, +2 na margem de ameaça e +2 no multiplicador de crítico. Requer 3º círculo e afinidade.",
"circ": 3,
"af": true
}
},
{
"nome": "Armadura de Sangue",
"elem": "Sangue",
"circ": 1,
"ex": {
"Execução": "padrão",
"Alcance": "pessoal",
"Alvo": "você",
"Duração": "cena"
},
"desc": [
"Concede +5 na Defesa, cumulativo com outros rituais, mas não com equipamento."
],
"disc": {
"pe": 5,
"t": "+10 na Defesa e resistência 5 contra danos balístico, corte, impacto e perfuração. Requer 3º círculo.",
"circ": 3,
"af": false
},
"ver": {
"pe": 9,
"t": "+15 na Defesa e resistência 10 contra esses danos. Requer 4º círculo e afinidade.",
"circ": 4,
"af": true
}
},
{
"nome": "Corpo Adaptado",
"elem": "Sangue",
"circ": 1,
"ex": {
"Execução": "padrão",
"Alcance": "toque",
"Alvo": "1 pessoa ou animal",
"Duração": "cena"
},
"desc": [
"Permite sobreviver em ambientes hostis, resistir a calor e frio extremos, respirar na água ou em fumaça densa."
],
"disc": {
"pe": 2,
"t": "duração de um dia.",
"circ": 0,
"af": false
},
"ver": {
"pe": 5,
"t": "alcance curto e afeta pessoas ou animais escolhidos.",
"circ": 0,
"af": false
}
},
{
"nome": "Distorcer Aparência",
"elem": "Sangue",
"circ": 1,
"ex": {
"Execução": "padrão",
"Alcance": "pessoal",
"Alvo": "você",
"Duração": "cena",
"Resistência": "Vontade desacredita"
},
"desc": [
"Modifica sua aparência para parecer outra pessoa, incluindo voz e características físicas. Concede +10 em Enganação para disfarce."
],
"disc": {
"pe": 2,
"t": "permite alterar a aparência de uma pessoa tocada.",
"circ": 0,
"af": false
},
"ver": {
"pe": 5,
"t": "afeta pessoas escolhidas. Requer 3º círculo.",
"circ": 3,
"af": false
}
},
{
"nome": "Fortalecimento Sensorial",
"elem": "Sangue",
"circ": 1,
"ex": {
"Execução": "padrão",
"Alcance": "pessoal",
"Alvo": "você",
"Duração": "cena"
},
"desc": [
"Concede +1 dado em Investigação, Luta, Percepção e Pontaria."
],
"disc": {
"pe": 2,
"t": "inimigos sofrem –1 dado em ataques contra você. Requer 2º círculo.",
"circ": 2,
"af": false
},
"ver": {
"pe": 5,
"t": "imunidade a surpreendido e desprevenido, além de +10 em Defesa e Reflexos. Requer 4º círculo e afinidade.",
"circ": 4,
"af": true
}
},
{
"nome": "Ódio Incontrolável",
"elem": "Sangue",
"circ": 1,
"ex": {
"Execução": "padrão",
"Alcance": "toque",
"Alvo": "1 pessoa",
"Duração": "cena"
},
"desc": [
"Concede +2 em ataques e dano corpo a corpo e resistência 5 contra danos balístico, corte, impacto e perfuração. O alvo precisa atacar alguém a cada rodada."
],
"disc": {
"pe": 2,
"t": "permite um ataque corpo a corpo adicional ao usar a ação Agredir.",
"circ": 0,
"af": false
},
"ver": {
"pe": 5,
"t": "bônus de +5 em ataques e dano, além de sofrer apenas metade dos danos balístico, corte, impacto e perfuração. Requer 3º círculo e afinidade.",
"circ": 3,
"af": true
}
},
{
"nome": "Cinerária",
"elem": "Medo",
"circ": 1,
"ex": {
"Execução": "padrão",
"Alcance": "curto",
"Área": "nuvem de 6m de raio",
"Duração": "cena"
},
"desc": [
"Rituais conjurados dentro da névoa recebem +5 na DT."
],
"disc": {
"pe": 2,
"t": "rituais dentro da névoa custam 2 PE a menos.",
"circ": 0,
"af": false
},
"ver": {
"pe": 5,
"t": "rituais dentro da névoa causam dano maximizado.",
"circ": 0,
"af": false
}
},
{
"nome": "Aprimorar Mente",
"elem": "Conhecimento",
"circ": 2,
"ex": {
"Execução": "padrão",
"Alcance": "toque",
"Alvo": "1 ser",
"Duração": "cena"
},
"desc": [
"Concede +1 em Intelecto ou Presença, à escolha do alvo."
],
"disc": {
"pe": 3,
"t": "bônus +2. Requer 3º círculo.",
"circ": 3,
"af": false
},
"ver": {
"pe": 7,
"t": "bônus +3. Requer 4º círculo e afinidade.",
"circ": 4,
"af": true
}
},
{
"nome": "Detecção de Ameaças",
"elem": "Conhecimento",
"circ": 2,
"ex": {
"Execução": "padrão",
"Alcance": "pessoal",
"Área": "esfera de 18m",
"Duração": "cena"
},
"desc": [
"Detecta a presença de seres hostis ou armadilhas. Com uma ação de movimento e Percepção DT 20, descobre direção e distância."
],
"disc": {
"pe": 3,
"t": "não fica desprevenido contra perigos detectados e recebe +5 contra armadilhas. Requer 3º círculo.",
"circ": 3,
"af": false
},
"ver": {
"pe": 5,
"t": "duração de um dia e mantém os benefícios de Discente. Requer 4º círculo.",
"circ": 4,
"af": false
}
},
{
"nome": "Esconder dos Olhos",
"elem": "Conhecimento",
"circ": 2,
"ex": {
"Execução": "livre",
"Alcance": "pessoal",
"Alvo": "você",
"Duração": "1 rodada"
},
"desc": [
"Fica invisível, recebendo camuflagem total e +15 em Furtividade. O efeito termina se fizer ataque ou ação hostil."
],
"disc": {
"pe": 3,
"t": "cria uma esfera de invisibilidade que protege você e aliados próximos. Duração sustentada. Requer 3º círculo.",
"circ": 3,
"af": false
},
"ver": {
"pe": 7,
"t": "torna outra pessoa invisível, sem encerrar o efeito quando ela ataca. Requer 4º círculo e afinidade.",
"circ": 4,
"af": true
}
},
{
"nome": "Invadir Mente",
"elem": "Conhecimento",
"circ": 2,
"ex": {
"Execução": "padrão",
"Alcance": "médio ou toque",
"Alvo": "1 ser ou duas pessoas voluntárias",
"Duração": "instantânea ou um dia"
},
"desc": [
"Escolha entre Rajada Mental, que causa 6d6 de dano de Conhecimento e deixa o alvo atordoado por uma rodada, ou Ligação Telepática, que permite comunicação mental entre duas pessoas."
],
"disc": {
"pe": 3,
"t": "Rajada causa 10d6; Ligação permite enxergar e ouvir pelos sentidos do alvo. Requer 3º círculo.",
"circ": 3,
"af": false
},
"ver": {
"pe": 7,
"t": "Rajada afeta seres escolhidos e Ligação conecta até cinco pessoas. Requer 4º círculo.",
"circ": 4,
"af": false
}
},
{
"nome": "Localização",
"elem": "Conhecimento",
"circ": 2,
"ex": {
"Execução": "padrão",
"Alcance": "pessoal",
"Área": "círculo de 90m de raio",
"Duração": "cena"
},
"desc": [
"Indica direção e distância da pessoa ou objeto mais próximo que corresponda à descrição escolhida. Pode ser bloqueado por uma fina camada de chumbo."
],
"disc": {
"pe": 3,
"t": "uma pessoa tocada descobre o caminho mais direto para entrar ou sair de um lugar.",
"circ": 0,
"af": false
},
"ver": {
"pe": 7,
"t": "aumenta a área para um círculo de 1km. Requer 4º círculo.",
"circ": 4,
"af": false
}
},
{
"nome": "Chamas do Caos",
"elem": "Energia",
"circ": 2,
"ex": {
"Execução": "padrão",
"Alcance": "curto",
"Alvo": "varia",
"Duração": "cena"
},
"desc": [
"Escolha um efeito: Chamejar, para uma arma causar +1d6 de fogo; Esquentar, para aquecer um objeto e causar 1d6 de fogo por rodada; Extinguir, para apagar uma chama Grande ou menor; Modelar, para movimentar uma chama e causar 3d6 de fogo ao atravessar o espaço de alguém."
],
"disc": {
"pe": 3,
"t": "permite projetar uma labareda que causa 4d6 de Energia, Reflexos reduz à metade.",
"circ": 0,
"af": false
},
"ver": {
"pe": 7,
"t": "aumenta o dano da labareda para 8d6. Requer 3º círculo.",
"circ": 3,
"af": false
}
},
{
"nome": "Contenção Fantasmagórica",
"elem": "Energia",
"circ": 2,
"ex": {
"Execução": "padrão",
"Alcance": "médio",
"Alvo": "1 ser",
"Duração": "cena",
"Resistência": "Reflexos anula"
},
"desc": [
"Três laços de Energia agarram o alvo. Cada laço possui Defesa 10, 10 PV, RD 5 e imunidade a Energia. O alvo pode tentar escapar com Atletismo."
],
"disc": {
"pe": 3,
"t": "seis laços, distribuídos entre alvos, com mínimo de dois por alvo. Requer 3º círculo.",
"circ": 3,
"af": false
},
"ver": {
"pe": 5,
"t": "laços destruídos causam 2d6+2 de Energia no alvo agarrado. Requer 3º círculo e afinidade.",
"circ": 3,
"af": true
}
},
{
"nome": "Dissonância Acústica",
"elem": "Energia",
"circ": 2,
"ex": {
"Execução": "padrão",
"Alcance": "médio",
"Área": "esfera de 6m de raio",
"Duração": "sustentada"
},
"desc": [
"Cria uma área de dissonância que deixa todos surdos e impede a conjuração de rituais."
],
"disc": {
"pe": 1,
"t": "transforma um objeto em fonte de silêncio em um raio de 3m.",
"circ": 0,
"af": false
},
"ver": {
"pe": 3,
"t": "duração cena; nenhum som sai da área, mas os seres dentro podem falar, ouvir e conjurar rituais. Requer 3º círculo.",
"circ": 3,
"af": false
}
},
{
"nome": "Sopro do Caos",
"elem": "Energia",
"circ": 2,
"ex": {
"Execução": "padrão",
"Alcance": "médio",
"Área": "varia",
"Duração": "sustentada"
},
"desc": [
"Escolha Ascender, para erguer um ser ou objeto Médio até 30m; Sopro, para empurrar alvos Médios ou menores em um cone de 4,5m; ou Vento, para criar ou reduzir vento forte."
],
"disc": {
"pe": 3,
"t": "afeta alvos Grandes.",
"circ": 0,
"af": false
},
"ver": {
"pe": 9,
"t": "afeta alvos Enormes.",
"circ": 0,
"af": false
}
},
{
"nome": "Tela de Ruído",
"elem": "Energia",
"circ": 2,
"ex": {
"Execução": "padrão",
"Alcance": "pessoal",
"Alvo": "você",
"Duração": "cena"
},
"desc": [
"Concede 30 PV temporários, mas apenas contra danos balístico, corte, impacto e perfuração. Também pode ser conjurado como reação para receber resistência 15 contra um dano."
],
"disc": {
"pe": 3,
"t": "60 PV temporários e resistência 30.",
"circ": 0,
"af": false
},
"ver": {
"pe": 7,
"t": "cria uma esfera imóvel que impede a passagem de seres, objetos e efeitos de dano. Requer 4º círculo.",
"circ": 4,
"af": false
}
},
{
"nome": "Desacelerar Impacto",
"elem": "Morte",
"circ": 2,
"ex": {
"Execução": "reação",
"Alcance": "curto",
"Alvos": "1 ser ou objetos somando até 10 espaços",
"Duração": "até chegar ao solo ou cena"
},
"desc": [
"Reduz a velocidade da queda para 18m por rodada, evitando dano de queda. Contra projéteis, reduz o dano pela metade."
],
"disc": null,
"ver": {
"pe": 3,
"t": "afeta seres ou objetos somando até 100 espaços.",
"circ": 0,
"af": false
}
},
{
"nome": "Eco Espiral",
"elem": "Morte",
"circ": 2,
"ex": {
"Execução": "padrão",
"Alcance": "curto",
"Alvo": "1 ser",
"Duração": "2 rodadas",
"Resistência": "Fortitude reduz à metade"
},
"desc": [
"Cria uma cópia de cinzas do alvo. No turno seguinte, você precisa gastar uma ação padrão para se concentrar; no segundo, precisa gastar outra para descarregar. O alvo sofre dano de Morte igual ao dano que recebeu na rodada da concentração."
],
"disc": {
"pe": 3,
"t": "afeta até cinco seres.",
"circ": 0,
"af": false
},
"ver": {
"pe": 7,
"t": "permite descarregar na terceira rodada. Requer 4º círculo e afinidade.",
"circ": 4,
"af": true
}
},
{
"nome": "Miasma Entrópico",
"elem": "Morte",
"circ": 2,
"ex": {
"Execução": "padrão",
"Alcance": "médio",
"Área": "nuvem de 6m de raio",
"Duração": "instantânea",
"Resistência": "Fortitude parcial"
},
"desc": [
"Causa 4d8 de dano químico e deixa os alvos enjoados por uma rodada. Resistência reduz o dano à metade e evita a condição."
],
"disc": {
"pe": 3,
"t": "dano passa para 6d8 de Morte.",
"circ": 0,
"af": false
},
"ver": {
"pe": 7,
"t": "como Discente, mas a nuvem dura três rodadas e causa dano novamente a quem iniciar o turno nela. Requer 3º círculo.",
"circ": 3,
"af": false
}
},
{
"nome": "Paradoxo",
"elem": "Morte",
"circ": 2,
"ex": {
"Execução": "padrão",
"Alcance": "médio",
"Área": "esfera de 6m de raio",
"Duração": "instantânea",
"Resistência": "Fortitude reduz à metade"
},
"desc": [
"Causa 6d6 de dano de Morte nos seres da área."
],
"disc": {
"pe": 3,
"t": "cria uma esfera de 1,5m que causa 4d6 de dano e pode ser movimentada 9m por rodada.",
"circ": 0,
"af": false
},
"ver": {
"pe": 7,
"t": "causa 13d6. Alvos reduzidos a 0 PV podem ser transformados em cinzas. Requer 4º círculo.",
"circ": 4,
"af": false
}
},
{
"nome": "Velocidade Mortal",
"elem": "Morte",
"circ": 2,
"ex": {
"Execução": "padrão",
"Alcance": "curto",
"Alvo": "1 ser",
"Duração": "sustentada"
},
"desc": [
"O alvo recebe uma ação de movimento adicional por turno. Essa ação não pode ser usada para conjurar rituais."
],
"disc": {
"pe": 3,
"t": "concede uma ação padrão adicional.",
"circ": 0,
"af": false
},
"ver": {
"pe": 7,
"t": "afeta alvos escolhidos. Requer 4º círculo e afinidade.",
"circ": 4,
"af": true
}
},
{
"nome": "Aprimorar Físico",
"elem": "Sangue",
"circ": 2,
"ex": {
"Execução": "padrão",
"Alcance": "toque",
"Alvo": "1 ser",
"Duração": "cena"
},
"desc": [
"Concede +1 em Agilidade ou Força."
],
"disc": {
"pe": 3,
"t": "bônus +2. Requer 3º círculo.",
"circ": 3,
"af": false
},
"ver": {
"pe": 7,
"t": "bônus +3. Requer 4º círculo e afinidade.",
"circ": 4,
"af": true
}
},
{
"nome": "Descarnar",
"elem": "Sangue",
"circ": 2,
"ex": {
"Execução": "padrão",
"Alcance": "toque",
"Alvo": "1 ser",
"Duração": "instantânea",
"Resistência": "Fortitude parcial"
},
"desc": [
"Causa 6d8 de dano, metade corte e metade Sangue, além de hemorragia que causa 2d8 de Sangue por turno até ser estancada."
],
"disc": {
"pe": 3,
"t": "dano inicial de 10d8 e hemorragia de 4d8. Requer 3º círculo.",
"circ": 3,
"af": false
},
"ver": {
"pe": 7,
"t": "seus ataques corpo a corpo causam 4d8 de Sangue adicional e provocam hemorragia. Requer 3º círculo e afinidade.",
"circ": 3,
"af": true
}
},
{
"nome": "Flagelo de Sangue",
"elem": "Sangue",
"circ": 2,
"ex": {
"Execução": "padrão",
"Alcance": "toque",
"Alvo": "1 pessoa",
"Duração": "cena",
"Resistência": "Fortitude parcial"
},
"desc": [
"Marca o alvo com uma ordem. Cada vez que ele desobedece, sofre 10d6 de dano de Sangue e fica enjoado por uma rodada. Dois sucessos seguidos na resistência encerram a marca."
],
"disc": {
"pe": 3,
"t": "afeta um ser, exceto criaturas de Sangue. Requer 3º círculo.",
"circ": 3,
"af": false
},
"ver": {
"pe": 7,
"t": "como Discente, mas dura um dia. Requer 4º círculo e afinidade.",
"circ": 4,
"af": true
}
},
{
"nome": "Hemofagia",
"elem": "Sangue",
"circ": 2,
"ex": {
"Execução": "padrão",
"Alcance": "toque",
"Alvo": "1 ser",
"Duração": "instantânea",
"Resistência": "Fortitude reduz à metade"
},
"desc": [
"Causa 6d6 de dano de Sangue e recupera PV iguais à metade do dano causado."
],
"disc": {
"pe": 3,
"t": "não permite resistência e pode ser combinado com ataque corpo a corpo.",
"circ": 0,
"af": false
},
"ver": {
"pe": 7,
"t": "permite drenar um ser por rodada, causando 4d6 de Sangue e recuperando metade do dano. Requer 4º círculo.",
"circ": 4,
"af": false
}
},
{
"nome": "Transfusão Vital",
"elem": "Sangue",
"circ": 2,
"ex": {
"Execução": "padrão",
"Alcance": "toque",
"Alvo": "1 ser",
"Duração": "instantânea"
},
"desc": [
"Você perde até 30 PV para curar a mesma quantidade em outra pessoa. Não pode ficar com menos de 1 PV."
],
"disc": {
"pe": 3,
"t": "pode transferir até 50 PV. Requer 3º círculo.",
"circ": 3,
"af": false
},
"ver": {
"pe": 7,
"t": "pode transferir até 100 PV. Requer 4º círculo.",
"circ": 4,
"af": false
}
},
{
"nome": "Proteção contra Rituais",
"elem": "Medo",
"circ": 2,
"ex": {
"Execução": "padrão",
"Alcance": "toque",
"Alvo": "1 ser",
"Duração": "cena"
},
"desc": [
"Concede resistência 5 contra dano paranormal e +5 em testes de resistência contra rituais e habilidades de criaturas paranormais."
],
"disc": {
"pe": 3,
"t": "afeta até cinco seres tocados. Requer 3º círculo.",
"circ": 3,
"af": false
},
"ver": {
"pe": 6,
"t": "afeta até cinco seres, concede resistência 10 e +10 em testes de resistência. Requer 4º círculo.",
"circ": 4,
"af": false
}
},
{
"nome": "Rejeitar Névoa",
"elem": "Medo",
"circ": 2,
"ex": {
"Execução": "padrão",
"Alcance": "curto",
"Área": "nuvem de 6m de raio",
"Duração": "cena"
},
"desc": [
"Aumenta o custo dos rituais na área em +2 PE por círculo e aumenta sua execução em um passo. Também anula Cinerária, a menos que seu conjurador gaste uma ação completa por rodada para mantê-la."
],
"disc": {
"pe": 2,
"t": "reduz em 5 a DT de resistência contra rituais na área.",
"circ": 0,
"af": false
},
"ver": {
"pe": 5,
"t": "além do efeito Discente, o dano de rituais dentro da névoa é sempre mínimo.",
"circ": 0,
"af": false
}
},
{
"nome": "Alterar Memória",
"elem": "Conhecimento",
"circ": 3,
"ex": {
"Execução": "padrão",
"Alcance": "toque",
"Alvo": "1 pessoa",
"Duração": "instantânea",
"Resistência": "Vontade anula"
},
"desc": [
"Permite apagar ou modificar memórias de até uma hora atrás. Não permite reescrever completamente os acontecimentos. O alvo recupera as memórias em 1d4 dias."
],
"disc": null,
"ver": {
"pe": 4,
"t": "permite alterar ou apagar memórias de até 24 horas atrás. Requer 4º círculo.",
"circ": 4,
"af": false
}
},
{
"nome": "Contato Paranormal",
"elem": "Conhecimento",
"circ": 3,
"ex": {
"Execução": "completa",
"Alcance": "pessoal",
"Alvo": "você",
"Duração": "um dia"
},
"desc": [
"Você recebe seis dados d6 que podem ser usados para adicionar resultados a testes de perícia. Sempre que um dado resultar em 6, perde 2 pontos de Sanidade. O ritual termina quando os dados acabam ou sua Sanidade chega a 0."
],
"disc": {
"pe": 4,
"t": "dados passam a ser d8; resultados 8 custam 3 de Sanidade. Requer 4º círculo.",
"circ": 4,
"af": false
},
"ver": {
"pe": 9,
"t": "dados passam a ser d12; resultados 12 custam 5 de Sanidade. Requer 4º círculo e afinidade.",
"circ": 4,
"af": true
}
},
{
"nome": "Mergulho Mental",
"elem": "Conhecimento",
"circ": 3,
"ex": {
"Execução": "padrão",
"Alcance": "toque",
"Alvo": "1 pessoa",
"Duração": "sustentada",
"Resistência": "Vontade parcial"
},
"desc": [
"Enquanto mantém contato físico com o alvo, você pode fazer perguntas de sim ou não. Se ele falhar na resistência, precisa responder com sinceridade. Durante o efeito, você fica desprevenido."
],
"disc": null,
"ver": {
"pe": 4,
"t": "permite realizar o ritual à distância por meio de uma cuba de ouro com água, máscara e informações sobre o alvo. Requer 4º círculo.",
"circ": 4,
"af": false
}
},
{
"nome": "Vidência",
"elem": "Conhecimento",
"circ": 3,
"ex": {
"Execução": "completa",
"Alcance": "ilimitado",
"Alvo": "1 ser",
"Duração": "cinco rodadas",
"Resistência": "Vontade anula"
},
"desc": [
"Por meio de uma superfície reflexiva, permite ver e ouvir um alvo e seus arredores. O alvo faz testes de Vontade no início dos turnos para impedir a observação. Duas resistências seguidas encerram o ritual e concedem imunidade por uma semana.",
"O conhecimento que você tem sobre o alvo modifica a resistência: conhecer pouco favorece o alvo; possuir pertences ou partes do corpo dele dificulta sua resistência."
],
"disc": null,
"ver": null
},
{
"nome": "Convocação Instantânea",
"elem": "Energia",
"circ": 3,
"ex": {
"Execução": "padrão",
"Alcance": "ilimitado",
"Alvo": "1 objeto de até 2 espaços",
"Duração": "instantânea",
"Resistência": "Vontade anula"
},
"desc": [
"Invoca para sua mão um objeto previamente marcado com o símbolo do ritual. Se estiver sendo segurado por outra pessoa, ela pode resistir. Após a convocação, você pode enviá-lo de volta durante uma hora."
],
"disc": {
"pe": 4,
"t": "permite convocar objeto de até 10 espaços.",
"circ": 0,
"af": false
},
"ver": {
"pe": 9,
"t": "cria um esconderijo paranormal para um recipiente Médio com até 10 espaços de itens. Exige miniatura do recipiente e custa 1 PE permanentemente.",
"circ": 0,
"af": false
}
},
{
"nome": "Salto Fantasma",
"elem": "Energia",
"circ": 3,
"ex": {
"Execução": "padrão",
"Alcance": "médio",
"Alvo": "você",
"Duração": "instantânea"
},
"desc": [
"Seu corpo vira Energia e reaparece em um local que você já observou, mesmo sem linha de visão. Não pode surgir dentro de objetos sólidos. Depois de usar, não pode agir pelo resto do turno."
],
"disc": {
"pe": 2,
"t": "execução reação; salta 1,5m e recebe +10 na Defesa e Reflexos contra um ataque ou efeito iminente.",
"circ": 0,
"af": false
},
"ver": {
"pe": 4,
"t": "alcance longo e transporta você e até dois seres voluntários tocados.",
"circ": 0,
"af": false
}
},
{
"nome": "Transfigurar Água",
"elem": "Energia",
"circ": 3,
"ex": {
"Execução": "padrão",
"Alcance": "longo",
"Área": "esfera de 30m de raio",
"Duração": "cena"
},
"desc": [
"Escolha um efeito: Congelar água; Derreter gelo; Enchente, elevando água em até 4,5m; Evaporar água e gelo, causando 5d8 de Energia em seres vivos na área; ou Partir a água, reduzindo seu nível em até 4,5m."
],
"disc": null,
"ver": {
"pe": 5,
"t": "aumenta o deslocamento de embarcações afetadas por Enchente e o dano de Evaporar para 10d8.",
"circ": 0,
"af": false
}
},
{
"nome": "Transfigurar Terra",
"elem": "Energia",
"circ": 3,
"ex": {
"Execução": "padrão",
"Alcance": "longo",
"Área": "nove cubos de 1,5m",
"Duração": "instantânea"
},
"desc": [
"Escolha Amolecer, provocando desabamento de 10d6 de impacto ou criando terreno difícil; Modelar, criando objetos e estruturas simples de pedra ou argila; ou Solidificar, prendendo seres com os pés em lama ou areia."
],
"disc": {
"pe": 3,
"t": "aumenta a área para 15 cubos.",
"circ": 0,
"af": false
},
"ver": {
"pe": 7,
"t": "também afeta minerais e metais. Requer 4º círculo.",
"circ": 4,
"af": false
}
},
{
"nome": "Âncora Temporal",
"elem": "Morte",
"circ": 3,
"ex": {
"Execução": "padrão",
"Alcance": "curto",
"Alvo": "1 ser",
"Duração": "cena",
"Resistência": "Vontade parcial"
},
"desc": [
"Uma aura temporal impede o alvo de se deslocar quando falha no teste de Vontade no início do turno. Dois sucessos seguidos encerram o efeito."
],
"disc": null,
"ver": {
"pe": 4,
"t": "afeta seres escolhidos. Requer 4º círculo.",
"circ": 4,
"af": false
}
},
{
"nome": "Poeira da Podridão",
"elem": "Morte",
"circ": 3,
"ex": {
"Execução": "padrão",
"Alcance": "médio",
"Área": "nuvem de 6m de raio",
"Duração": "sustentada",
"Resistência": "Fortitude reduz à metade"
},
"desc": [
"Cria uma nuvem que causa 4d8 de dano de Morte a seres e objetos na área ao conjurar e no início de cada turno seu. Quem falhar na resistência também não pode recuperar PV por uma rodada."
],
"disc": null,
"ver": {
"pe": 4,
"t": "dano passa para 4d8+16.",
"circ": 0,
"af": false
}
},
{
"nome": "Tentáculos de Lodo",
"elem": "Morte",
"circ": 3,
"ex": {
"Execução": "padrão",
"Alcance": "médio",
"Área": "círculo de 6m de raio",
"Duração": "cena"
},
"desc": [
"Tentáculos agarram os seres na área usando Ocultismo no lugar de Luta. Alvos já agarrados sofrem 4d6 de dano, metade impacto e metade Morte. A área é terreno difícil e os tentáculos são imunes a dano."
],
"disc": null,
"ver": {
"pe": 5,
"t": "raio de 9m e dano de 6d6.",
"circ": 0,
"af": false
}
},
{
"nome": "Zerar Entropia",
"elem": "Morte",
"circ": 3,
"ex": {
"Execução": "padrão",
"Alcance": "curto",
"Alvo": "1 pessoa",
"Duração": "cena",
"Resistência": "Vontade parcial"
},
"desc": [
"Paralisa o alvo. Se passar na resistência, fica lento. No início dos turnos, pode gastar uma ação completa para tentar encerrar o efeito."
],
"disc": {
"pe": 4,
"t": "afeta um ser. Requer 4º círculo.",
"circ": 4,
"af": false
},
"ver": {
"pe": 11,
"t": "afeta seres escolhidos. Requer 4º círculo e afinidade.",
"circ": 4,
"af": true
}
},
{
"nome": "Ferver Sangue",
"elem": "Sangue",
"circ": 3,
"ex": {
"Execução": "padrão",
"Alcance": "curto",
"Alvo": "1 ser",
"Duração": "sustentada",
"Resistência": "Fortitude parcial"
},
"desc": [
"O sangue do alvo entra em ebulição. Ao conjurar e no início de cada turno dele, causa 4d8 de dano de Sangue e deixa fraco se falhar na resistência. Se passar, sofre metade do dano e evita a condição. Dois sucessos seguidos encerram o efeito."
],
"disc": null,
"ver": {
"pe": 4,
"t": "afeta seres escolhidos. Requer 4º círculo e afinidade.",
"circ": 4,
"af": true
}
},
{
"nome": "Forma Monstruosa",
"elem": "Sangue",
"circ": 3,
"ex": {
"Execução": "padrão",
"Alcance": "pessoal",
"Alvo": "você",
"Duração": "cena"
},
"desc": [
"Transforma você em uma criatura Grande de Sangue, concedendo +5 em ataques e dano corpo a corpo e 30 PV temporários. Você perde a capacidade de falar e conjurar rituais e precisa atacar o ser mais próximo."
],
"disc": {
"pe": 3,
"t": "concede imunidade a atordoamento, fadiga, sangramento, sono e veneno.",
"circ": 0,
"af": false
},
"ver": {
"pe": 9,
"t": "bônus passa para +10 e PV temporários para 50. Requer 4º círculo e afinidade.",
"circ": 4,
"af": true
}
},
{
"nome": "Purgatório",
"elem": "Sangue",
"circ": 3,
"ex": {
"Execução": "padrão",
"Alcance": "curto",
"Área": "6m de raio",
"Duração": "sustentada",
"Resistência": "Fortitude parcial"
},
"desc": [
"Cria uma poça de sangue que deixa inimigos vulneráveis a danos balístico, corte, impacto e perfuração. Quem tenta sair sofre 6d6 de dano de Sangue e precisa passar em Fortitude para conseguir se mover."
],
"disc": null,
"ver": null
},
{
"nome": "Vomitar Pestes",
"elem": "Sangue",
"circ": 3,
"ex": {
"Execução": "padrão",
"Alcance": "médio",
"Efeito": "enxame Grande",
"Duração": "sustentada",
"Resistência": "Reflexos reduz à metade"
},
"desc": [
"Cria um enxame de criaturas de Sangue. No final de cada turno seu, causa 5d12 de dano de Sangue a quem estiver no espaço ocupado. Pode ser movimentado 12m com uma ação de movimento."
],
"disc": {
"pe": 2,
"t": "alvos que falharem ficam agarrados pelo enxame.",
"circ": 0,
"af": false
},
"ver": {
"pe": 5,
"t": "enxame passa a ser Enorme e recebe deslocamento de voo 18m.",
"circ": 0,
"af": false
}
},
{
"nome": "Dissipar Ritual",
"elem": "Medo",
"circ": 3,
"ex": {
"Execução": "padrão",
"Alcance": "médio",
"Alvo ou área": "1 ser, objeto ou esfera de 3m",
"Duração": "instantânea"
},
"desc": [
"Faz um teste de Ocultismo. Anula rituais ativos no alvo ou área cuja DT seja igual ou menor que o resultado do teste. Também pode enfraquecer temporariamente itens amaldiçoados."
],
"disc": null,
"ver": null
},
{
"nome": "Controle Mental",
"elem": "Conhecimento",
"circ": 4,
"ex": {
"Execução": "padrão",
"Alcance": "médio",
"Alvo": "1 pessoa ou animal",
"Duração": "sustentada",
"Resistência": "Vontade parcial"
},
"desc": [
"Controla a mente do alvo, que obedece aos comandos, exceto ordens suicidas. No final de cada turno, ele pode tentar resistir novamente. Ao conseguir, fica pasmo por uma rodada."
],
"disc": {
"pe": 5,
"t": "afeta até cinco pessoas ou animais.",
"circ": 0,
"af": false
},
"ver": {
"pe": 10,
"t": "afeta até dez pessoas ou animais. Requer afinidade com Conhecimento.",
"circ": 0,
"af": true
}
},
{
"nome": "Inexistir",
"elem": "Conhecimento",
"circ": 4,
"ex": {
"Execução": "padrão",
"Alcance": "toque",
"Alvo": "1 ser",
"Duração": "instantânea",
"Resistência": "Vontade parcial"
},
"desc": [
"Causa 10d12+10 de dano de Conhecimento. Se passar na resistência, sofre 2d12 e fica debilitado por uma rodada. Se chegar a 0 PV, o alvo é apagado da existência."
],
"disc": {
"pe": 5,
"t": "dano de 15d12+15; dano resistido de 3d12.",
"circ": 0,
"af": false
},
"ver": {
"pe": 10,
"t": "dano de 20d12+20; dano resistido de 4d12. Requer afinidade.",
"circ": 0,
"af": true
}
},
{
"nome": "Possessão",
"elem": "Conhecimento",
"circ": 4,
"ex": {
"Execução": "padrão",
"Alcance": "longo",
"Alvo": "1 pessoa viva ou morta",
"Duração": "um dia",
"Resistência": "Vontade anula"
},
"desc": [
"Transfere sua consciência para o corpo do alvo. Você mantém sua ficha, mas usa os atributos físicos e deslocamento do corpo possuído. Se o alvo resistir, fica imune ao ritual por um dia. Se um dos corpos morrer, a consciência sobrevivente pode ficar permanentemente presa no novo corpo."
],
"disc": null,
"ver": null
},
{
"nome": "Alterar Destino",
"elem": "Energia",
"circ": 4,
"ex": {
"Execução": "reação",
"Alcance": "pessoal",
"Alvo": "você",
"Duração": "instantânea"
},
"desc": [
"Você analisa possibilidades futuras e recebe +15 em um teste de resistência ou na Defesa contra um ataque."
],
"disc": null,
"ver": {
"pe": 5,
"t": "alcance curto e pode beneficiar um aliado escolhido.",
"circ": 0,
"af": false
}
},
{
"nome": "Deflagração de Energia",
"elem": "Energia",
"circ": 4,
"ex": {
"Execução": "completa",
"Alcance": "pessoal",
"Área": "explosão de 15m de raio",
"Resistência": "Fortitude parcial"
},
"desc": [
"Libera uma explosão de Energia que causa 3d10×10 de dano. Itens tecnológicos na área param de funcionar. Você não é afetado. Quem passar na resistência sofre metade do dano e tem os itens recuperados após 1d4 rodadas."
],
"disc": null,
"ver": {
"pe": 5,
"t": "afeta apenas alvos escolhidos.",
"circ": 0,
"af": false
}
},
{
"nome": "Teletransporte",
"elem": "Energia",
"circ": 4,
"ex": {
"Execução": "padrão",
"Alcance": "toque",
"Alvo": "até cinco seres voluntários",
"Duração": "instantânea"
},
"desc": [
"Teletransporta os alvos e seus equipamentos para um local a até 1.000km. Exige teste de Ocultismo: DT 25 para local familiar, DT 30 para local visitado e DT 35 para local conhecido apenas por descrição. Falhar pode levar a um lugar errado; falhar por 5 ou mais causa falha total e atordoamento por 1d4 rodadas."
],
"disc": null,
"ver": {
"pe": 5,
"t": "permite teletransportar para qualquer lugar da Terra.",
"circ": 0,
"af": false
}
},
{
"nome": "Convocar o Algoz",
"elem": "Morte",
"circ": 4,
"ex": {
"Execução": "padrão",
"Alcance": "1,5m",
"Alvo": "1 pessoa",
"Duração": "sustentada",
"Resistência": "Vontade e Fortitude parciais"
},
"desc": [
"Invoca uma manifestação do maior medo do alvo. O Algoz persegue a vítima. Quando se aproxima, pode deixá-la abalada; quando chega adjacente, pode provocar um colapso. Se a vítima resistir ao colapso, sofre 6d6 de dano de Morte, que não pode reduzi-la abaixo de 1 PV."
],
"disc": null,
"ver": null
},
{
"nome": "Distorção Temporal",
"elem": "Morte",
"circ": 4,
"ex": {
"Execução": "padrão",
"Alcance": "pessoal",
"Alvo": "você",
"Duração": "três rodadas"
},
"desc": [
"Cria um bolsão temporal no qual você pode agir, mas não pode sair do lugar nem interagir com seres e objetos. Efeitos contínuos não o afetam e suas ações não afetam o mundo exterior enquanto o efeito durar."
],
"disc": null,
"ver": null
},
{
"nome": "Fim Inevitável",
"elem": "Morte",
"circ": 4,
"ex": {
"Execução": "completa",
"Alcance": "extremo",
"Efeito": "buraco negro de 1,5m de diâmetro",
"Duração": "quatro rodadas",
"Resistência": "Fortitude parcial"
},
"desc": [
"Cria um vácuo que puxa seres e objetos em até 90m. No início dos quatro turnos seguintes, seres na área fazem Fortitude; quem falha cai e é puxado 30m em direção ao vácuo. Seres e objetos que começam o turno tocando o vácuo sofrem 100 de dano de Morte por rodada."
],
"disc": {
"pe": 5,
"t": "duração de cinco rodadas e você não é afetado. Requer afinidade.",
"circ": 0,
"af": true
},
"ver": {
"pe": 10,
"t": "duração de seis rodadas e seres escolhidos não são afetados. Requer afinidade.",
"circ": 0,
"af": true
}
},
{
"nome": "Capturar o Coração",
"elem": "Sangue",
"circ": 4,
"ex": {
"Execução": "padrão",
"Alcance": "curto",
"Alvo": "1 pessoa",
"Duração": "cena",
"Resistência": "Vontade parcial"
},
"desc": [
"Desperta uma paixão obsessiva no alvo, que passa a tentar agradá-lo e ajudá-lo. No início de cada turno, o alvo pode resistir. Dois sucessos seguidos encerram o efeito."
],
"disc": null,
"ver": null
},
{
"nome": "Invólucro de Carne",
"elem": "Sangue",
"circ": 4,
"ex": {
"Execução": "padrão",
"Alcance": "curto",
"Efeito": "1 clone seu",
"Duração": "cena"
},
"desc": [
"Cria uma cópia sua com as mesmas estatísticas e equipamento mundano. Ela não possui consciência própria e precisa receber ordens. Você pode controlá-la diretamente, entrando em transe e usando seus sentidos. A cópia desaparece ao chegar a 0 PV ou sair do alcance."
],
"disc": null,
"ver": null
},
{
"nome": "Vínculo de Sangue",
"elem": "Sangue",
"circ": 4,
"ex": {
"Execução": "padrão",
"Alcance": "curto",
"Alvo": "1 ser",
"Duração": "cena",
"Resistência": "Fortitude anula"
},
"desc": [
"Cria um vínculo entre você e o alvo. Sempre que você sofrer dano, o alvo faz Fortitude; se falhar, você sofre metade do dano e ele recebe a outra metade. Você também pode inverter o efeito para receber metade do dano que o alvo sofreria. Alvos voluntários não precisam resistir."
],
"disc": null,
"ver": null
},
{
"nome": "Canalizar o Medo",
"elem": "Medo",
"circ": 4,
"ex": {
"Execução": "padrão",
"Alcance": "toque",
"Alvo": "1 pessoa",
"Duração": "permanente até ser descarregada"
},
"desc": [
"Transfere um ritual de até 3º círculo que você conhece para outra pessoa, permitindo que ela o conjure uma vez sem pagar PE. Enquanto o ritual não for usado, seus PE máximos diminuem pelo custo dele."
],
"disc": null,
"ver": null
},
{
"nome": "Conhecendo o Medo",
"elem": "Medo",
"circ": 4,
"ex": {
"Execução": "padrão",
"Alcance": "toque",
"Alvo": "1 pessoa",
"Duração": "instantânea",
"Resistência": "Vontade parcial"
},
"desc": [
"Se o alvo falhar, sua Sanidade é reduzida a 0 e ele fica enlouquecendo. Se passar, sofre 10d6 de dano mental e fica apavorado por uma rodada."
],
"disc": null,
"ver": null
},
{
"nome": "Lâmina do Medo",
"elem": "Medo",
"circ": 4,
"ex": {
"Execução": "padrão",
"Alcance": "toque",
"Alvo": "1 ser",
"Duração": "instantânea",
"Resistência": "Fortitude parcial"
},
"desc": [
"Manifesta uma lâmina impossível que atinge um alvo adjacente. Se falhar na resistência, o alvo fica com 0 PV e morrendo. Se passar, sofre 10d8 de dano de Medo, que ignora resistências, e fica apavorado por uma rodada.",
"Aprender este ritual exige um poder de trilha específico."
],
"disc": null,
"ver": null
},
{
"nome": "Medo Tangível",
"elem": "Medo",
"circ": 4,
"ex": {
"Execução": "padrão",
"Alcance": "pessoal",
"Alvo": "você",
"Duração": "cena"
},
"desc": [
"Transforma seu corpo em uma manifestação de Medo. Concede imunidade a várias condições, doenças e venenos, além de impedir que danos mundanos balístico, corte, impacto ou perfuração reduzam seus PV abaixo de 1."
],
"disc": null,
"ver": null
},
{
"nome": "Presença do Medo",
"elem": "Medo",
"circ": 4,
"ex": {
"Execução": "padrão",
"Alcance": "pessoal",
"Área": "emanação de 9m de raio",
"Duração": "sustentada"
},
"desc": [
"Você se torna um receptáculo do Medo. Seres na área quando o ritual é conjurado ou no início dos seus turnos sofrem 5d8 de dano mental e 5d8 de dano de Medo. Vontade reduz ambos à metade. Quem falhar fica atordoado por uma rodada, mas esse atordoamento só funciona uma vez por cena.",
"Os custos básicos por círculo são os da tabela de rituais do livro. Os custos dos aprimoramentos são adicionais.",
"Alguns rituais não possuem aprimoramento Discente ou Verdadeiro.",
"Quando o texto indica “requer 3º ou 4º círculo”, isso é um pré-requisito para usar aquela versão aprimorada, não significa que o ritual básico pertença a esse círculo.",
"Algumas descrições acima foram condensadas para facilitar a cópia; para regras específicas e decisões de situações incomuns, consulte a descrição original no livro.&#x20;"
],
"disc": null,
"ver": null
}
];