---
title: "Quants daus es necessiten per crear un joc així?"
date: 2026-07-20
category: "Daus, Regles"
blog: essencia
legacyIndex: 1
---

Els daus han sigut des del primer dia una part fonamental del joc. Encara que els he anat fent
servir per a coses molt diverses al llarg del procés: unes funcions han quedat obsoletes, altres les
he anat modificant fins a trobar la fórmula ideal, i cap ha perdurat intacta des del principi.

## Daus de descobriment i atac (2.0)

Una de les primeres funcions dels daus va ser a l'exploració del mapa. Quan els alquimistes es
movien pel món, si arribaven a una zona amb líquids —un llac, un pou o un riu— un dau (d6)
determinava quin líquid omplia aquella zona. I depenent del nivell en què es trobessin, els líquids
es tornaven més agressius:

### On mai saps què trobaràs

A mesura que s'avançava, les probabilitats de trobar un líquid inofensiu disminuïen i les opcions
més perilloses guanyaven terreny.

> Com que els alquimistes s'anaven fent més forts i acumulaven habilitats i objectes, aquest factor
> aleatori però probablement negatiu complicava la vida als jugadors.

Paral·lelament, mentre exploraven la cova en busca d'elements i combatien enemics, els alquimistes
també trobaven objectes interessants. Entre ells, vials abandonats en estanteries, en caixes o en
algun laboratori oblidat. Cada vial contenia un líquid que es determinava amb un dau; o també podia
ser que el vial estigués buit, cosa que afegia incertesa: no sabies si el vial que havies trobat et
salvaria la partida o seria una pèrdua de temps. I si era buit, podies utilitzar-lo per emmagatzemar
el líquid que t'interessés més.

### Apuntar sota pressió

Amb la versió 2.0 vaig donar un gir a l'atac a distància. Llançaves 2d6 per determinar el
modificador de dany i la tirada reflectia la precisió del jugador. De base ja tenies habilitat, però
els modificadors ambientals ho complicaven tot. Quan estaves en flames 🔥 o amb fang tòxic ☠️,
apuntar es tornava més complicat:

- Per cada 🔥 restaves 1 al valor més baix dels dos daus i per cada ☠️ restaves 1 al valor més alt,
  però cap dau podia baixar d'⚀.
- Si tenies llum ✨, al contrari, sumaves 1 als dos daus sense superar ⚅.

Un cop aplicats els modificadors, el resultat et deia si havies encertat de ple o t'havies quedat
curt:

- Si ambdós daus eren ⚀ o ⚁, no feies mal (x0).
- Si només un ho era, feies la meitat (x1/2).
- Si un dau era ⚄ i l'altre ⚅, el dany es doblava (x2).
- I si tots dos eren ⚅, era cop crític (x4).
- En qualsevol altre cas, el dany era normal (x1).

> A mesura que avançaves de nivell, perdies aquesta penalització per treure cares baixes, una manera
> de premiar l'experiència guanyada.

Una altra manera original d'atacar era tirant el vial contra els enemics, amb la seva tirada de daus
corresponent, és clar. 🎯 Podies llençar un vial fins a distància 3 per mullar de cop amb tots els
tokens a l'objectiu. Havies de fer una tirada de risc 🎲 1d6:

- Si treies de ⚂ a ⚅ encertaves, si treies ⚁ havies fallat, i si treies ⚀ et queien a sobre tots els
  tokens!

I el vial, esclar, no el podies recuperar.

### Pivotem: la versió de cartes

Al cap de poc temps vaig decidir eliminar aquestes mecàniques d'atac i d'exploració ja que no tenien
sentit. Havies de recordar masses coses, feien que la partida fos lenta i farragosa. Tenia molt
clara una cosa, s'havia de resoldre el problema que ens trobàvem durant les simulacions: el combat
havia de ser ràpid, però amb suficient profunditat perquè cada decisió comptés. Si l'atac era sempre
previsible, el joc es tornava mecànic. Si era massa aleatori, el jugador sentia que no controlava
res. La solució va passar per dissenyar un sistema de daus d'atac especial.

Per altra banda, a l'hora d'aconseguir líquids els alquimistes ho feien a través de les cartes
d'elements —que és com les vaig acabar anomenant— i ja no reaccionaven de forma irreversible quan es
tocaven entre si, sinó que es jugaven conjuntament com a atacs especials o per activar conjurs. La
nova versió del joc portava daus nous i algunes mecàniques canviades.

## Dau Elemental

Amb un dau es triava quina parella d'elements —diferent de l'aigua— formava part de la mà inicial
dels alquimistes. Cada cara representava un element diferent. Al principi cada element tenia una
cara del dau, però després vaig decidir que, en comptes de la cara d'aigua, hi hauria una cara amb
dues opcions. Semblava interessant donar cert poder al jugador i alhora oferir-li els pitjors
elements quant a iniciativa, el fang tòxic i la baba.

## Dau de Font Elemental

A partir de la versió 3.0 el joc es va convertir en un *deck builder*. Els alquimistes agafaven
cartes d'elements per anar construint la seva pila i a cada carta d'esdeveniment sortia quantes en
podien agafar de manera opcional de la pila central:

- El símbol d'un pou era per agafar-ne una.
- El d'un llac, per agafar-ne dues.

A la versió 4.0 vaig afegir el dau de font elemental, que es llançava per determinar quantes cartes
agafaves de la font d'elements. I era obligatori agafar aquell nombre, tant si t'interessava com si
no. Fins i tot podia passar que el dau et digués que no podies agafar cap carta, com si la font
s'hagués assecat just en aquell moment.

## Daus d'atac

Vaig decidir que cada enemic tingués una relació diferent amb cada líquid:

- Si era feble a l'element que feies servir, l'atac era molt més efectiu.
- Si era resistent, costava més.
- I si no era ni una cosa ni l'altra, el comportament era normal.

> Aquesta va ser l'única norma que va sobreviure a totes les versions del joc, perquè convertia el
> combat en una decisió real.

Davant teu tenies diversos enemics i havies de triar a qui atacar segons els elements que duies a la
mà. De cop, cada element tenia un propòsit diferent segons el rival que tinguessis al davant.

### La versió que gairebé necessitava calculadora (3.0)

Per començar, vaig dissenyar un dau especial amb valors -1, 0, 0, 1, 1, 2. La idea era que sovint
l'atac no fes mal, de vegades fes mal lleu, alguna vegada fes mal fort i de tant en tant et fessis
mal tu mateix. Fins aquí, tot correcte.

El problema venia després. Cada atac requeria aturar-se a pensar:

- L'enemic era resistent o feble?
- Usava una carta o dues?
- Llavors havies de recordar si tocava agafar el màxim, el mínim, sumar o multiplicar, i a sobre
  afegir el +1 o gestionar l'espasa.

> Massa factors per a un sol moment de joc. Calculadora en mà, el combat perdia tot el ritme.

Aquesta versió em va fer adonar que un joc ho ha de posar fàcil, no fer-te fer càlculs a cada atac.
Així que vaig simplificar-ho tot: tres daus diferents, un per a cada relació possible. Zero càlculs.

### Tres daus i cap equació (4.0, 5.0, 6.0)

- El primer va ser el **dau dèbil**, per quan l'enemic et resistia. Les cares eren 0(‑1PV), 0, 0, 1,
  1 i 2.
- Després vaig fer el **dau normal** amb 0, 1(‑1PV) (es va ajustar després a 1 sense perdre
  l'alquimista 1PV), 1, 1, 1 i 2.
- I el **dau fort**, per quan l'enemic era feble, amb 1, 1, 2, 2, 3 i 4.

L'espasa de la versió anterior no va desaparèixer del tot. Es va transformar en aquell -1PV que
apareixia al dau dèbil. L'alquímia encara et podia cremar els dits si no tenies cura.

La quantitat de daus que llançaves ho deia tot:

- Si l'enemic era resistent a l'element que feies servir, només recollies el dau dèbil.
- Si era normal, agafaves el dèbil i el normal.
- I si era feble, els tres.

> Res de constants, res de màxims ni mínims. Només mirar quants daus havies de posar a la mà.

I amb les cartes tenies dues opcions:

- Amb una carta d'element feies l'atac normal, llançant els daus que toquessin i sumant el resultat.
- Si havies estalviat dues cartes del mateix element, podies gastar-les juntes per fer un atac
  especial. Llavors el dany era automàtic i al màxim sense llençar ni un sol dau. Dos punts contra
  un resistent, quatre contra un normal, vuit contra un feble (es va ajustar després a 6 i finalment
  a 7).

Una recompensa per haver guardat les cartes adequades.

### Altres versions

També vaig provar de fusionar els tres daus en un de sol que servís per a totes les relacions
alhora. A cada cara hi havia valors escrits en colors diferents i triaves el que tocava segons si
l'enemic era feble, resistent o normal a l'element que havies fet servir. Algunes cantonades estaven
pintades de vermell i indicaven que l'alquimista rebia 1 punt de mal si quedaven a la cara superior.

Era interessant sobre el paper, però a la pràctica resultava massa tancat. Hi havia poques opcions i
era difícil de fer-lo encaixar.

> Amb tres daus separats, en canvi, treure un resultat molt bo era una alegria: la probabilitat era
> baixa i costava aconseguir-lo, però quan sortia, la recompensa es notava de veritat.

## Daus d'atac enemic / Qui rep el cop

Cada enemic actuava per ordre de velocitat i llançava 1d6 per determinar quin jugador era
l'objectiu. Si cap alquimista tenia el número que sortia, l'enemic fallava l'atac i no calia llençar
res més. Si encertava, es llançava un altre 1d6 per al multiplicador de dany. Les cares del dau
representaven multiplicacions al valor d'atac base de l'enemic (×0.5 arrodonit abaix o a dalt, ×1, o
×2). Suficient varietat per mantenir la tensió sense complicar els combats.

---

Al final, després de tant remenar daus i versions, em quedo amb una conclusió clara. Cada dau del
joc té una funció concreta: explorar, atacar, defensar-se o decidir. Tots responen a una necessitat
que vaig trobar durant el disseny. Al principi pot semblar que són molts, però un cop hi jugues,
t'adones que cada un té el seu moment i el seu propòsit. I això, en un joc de taula, és exactament
el que havien de tenir.
