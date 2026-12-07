"use client"

import React from 'react';
import Image from 'next/image';
import { CalendarCheck, ShieldCheck } from 'lucide-react';
import styles from '../../../styles/OnlineTraining.module.css';
import CalendlyCTA from '../../../components/CalendlyCTA';

type Shot = { src: string; alt: string };
type Row = { label: string; title: string; text: string; points: string[]; shots: Shot[] };

const rows: Row[] = [
  {
    label: 'Start dnia',
    title: 'Jeden ekran: kalendarz treningów i cele tygodnia',
    text: 'Po otwarciu aplikacji widzisz, które dni są treningowe, co zrobiłeś w tym miesiącu i ile zostało do celu tygodnia.',
    points: ['Kalendarz z oznaczonymi treningami', 'Cele tygodniowe: treningi, sen, kroki', 'Kroki pobierane z telefonu i zegarka'],
    shots: [{ src: '/images/online/home.jpg', alt: 'Ekran główny aplikacji: kalendarz treningów i cele tygodniowe' }],
  },
  {
    label: 'Plan treningowy',
    title: 'Plan ułożony od zera, z periodyzacją tydzień po tygodniu',
    text: 'Układam plan w blokach po kilka tygodni. Każdy dzień ma policzony czas, liczbę serii i ćwiczeń, więc wiesz, ile zajmie trening.',
    points: ['Bloki treningowe i progresja tygodniowa', 'Szacowany czas każdej sesji', 'Każde ćwiczenie z filmem instruktażowym'],
    shots: [
      { src: '/images/online/plan.jpg', alt: 'Konfiguracja planu treningowego z tygodniami bloku' },
      { src: '/images/online/plan-dni.jpg', alt: 'Dni treningowe w planie z czasem i liczbą serii' },
    ],
  },
  {
    label: 'Kontrola objętości',
    title: 'Mapa mięśni pokazuje, czy plan trafia w każdą partię',
    text: 'Aplikacja liczy serie wysokostymulujące (PWS) i fatygę dla każdej partii mięśniowej. Kolor od razu pokazuje, gdzie jest za mało, a gdzie za dużo.',
    points: ['Skala: za mało, dobrze, dużo, za dużo', 'Widok przód i tył', 'Podgląd całego tygodnia albo jednego dnia'],
    shots: [{ src: '/images/online/plan-mapa.jpg', alt: 'Mapa mięśni z objętością treningową PWS' }],
  },
  {
    label: 'Progres siły',
    title: 'Prognoza 1RM i objętość tydzień do tygodnia',
    text: 'Po każdym treningu aplikacja przelicza szacowany ciężar maksymalny w głównych bojach i sumuje objętość tygodnia. Obaj widzimy, czy idziesz do przodu.',
    points: ['Karty bojów z prognozą 1RM', 'Wykres PWS i fatygi z ostatnich tygodni', 'Porównanie tygodnia z poprzednim w procentach'],
    shots: [
      { src: '/images/online/postepy.jpg', alt: 'Postępy treningowe: poziom siły i prognoza 1RM' },
      { src: '/images/online/objetosc.jpg', alt: 'Wykres objętości tygodniowej PWS' },
    ],
  },
  {
    label: 'Sylwetka',
    title: 'Waga, obwody i tkanka tłuszczowa na jednym wykresie',
    text: 'Notujesz wagę i pomiary, a aplikacja rysuje trend z całego okresu współpracy. Pojedynczy gorszy dzień nie przesłania kierunku.',
    points: ['Wykres wagi z historią', 'Obwody i tkanka tłuszczowa', 'Zdjęcia sylwetki z porównaniem'],
    shots: [{ src: '/images/online/sylwetka.jpg', alt: 'Postępy sylwetkowe: wykres wagi' }],
  },
  {
    label: 'Dieta',
    title: 'Makroskładniki i jadłospis w tej samej aplikacji',
    text: 'Masz cel białka, węglowodanów i tłuszczów na każdy dzień. Jadłospis układa się pod Twoje kalorie, a korekta kalorii uwzględnia ruch z całego dnia.',
    points: ['„Ułóż dla mnie dietę”: jadłospis pod kalorie i preferencje', 'Skaner kodów kreskowych i lista zakupów', 'Suplementacja zaplanowana na każdy dzień'],
    shots: [{ src: '/images/online/dieta.jpg', alt: 'Ekran diety: makroskładniki i plan posiłków' }],
  },
];

const week = [
  { day: 'Trening', text: 'Robisz trening w aplikacji: ciężar, powtórzenia, RIR. Ja widzę wynik po zakończeniu.' },
  { day: 'Codziennie', text: 'Waga, kroki i posiłki zapisują się na bieżąco. Kroki i tętno pobierają się z zegarka.' },
  { day: 'Koniec tygodnia', text: 'Wysyłasz raport tygodniowy i krótką ankietę. Piszesz do mnie na czacie, gdy masz pytanie.' },
  { day: 'Nowy tydzień', text: 'Analizuję objętość, progres i wagę. Zmieniam plan albo kalorie, jeśli dane tego wymagają.' },
];

const steps = [
  { title: 'Rozmowa 15 minut', text: 'Omawiamy Twój cel, historię kontuzji i sprawdzamy, czy prowadzenie online pasuje do Ciebie.' },
  { title: 'Wywiad i testy ruchowe', text: 'Przeprowadzam wywiad wideo i proszę o nagranie kilku testów ruchowych w domu.' },
  { title: 'Plan i dieta w aplikacji', text: 'Dostajesz dostęp do aplikacji z planem ułożonym od zera i jadłospisem dopasowanym do kalorii.' },
  { title: 'Raport co tydzień', text: 'Analizuję Twoje treningi, wagę, pomiary i ankietę. Plan zmieniam na bieżąco.' },
];

const OnlineTrainingClient = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>Prowadzenie online przez fizjoterapeutę w mojej aplikacji</h1>
          <p className={styles.subtitle}>
            Plan treningowy, dieta, pomiary i kontakt ze mną w jednej aplikacji, którą sam zaprojektowałem. Widzę każdy Twój trening, wagę i kroki, więc plan zmieniam na podstawie danych, nie domysłów.
          </p>
          <CalendlyCTA ctaSource="online_hero" serviceType="online" ctaLabel="Umów rozmowę" className={styles.heroCta}>
            <CalendarCheck size={22} />
            Umów rozmowę
          </CalendlyCTA>
          <p className={styles.heroHint}>15 minut · pokażę Ci aplikację od środka</p>
        </header>

        <div className={styles.showcase}>
          {rows.map((row, i) => (
            <div key={row.title} className={`${styles.showcaseRow} ${i % 2 === 1 ? styles.showcaseRowReverse : ''}`}>
              <div className={styles.showcaseText}>
                <div className={styles.showcaseLabel}>{row.label}</div>
                <h3>{row.title}</h3>
                <p>{row.text}</p>
                <ul className={styles.showcaseList}>
                  {row.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </div>
              <div className={styles.phones}>
                {row.shots.map((s) => (
                  <div key={s.src} className={`${styles.phone} ${row.shots.length === 1 ? styles.phoneSingle : ''}`}>
                    <Image src={s.src} alt={s.alt} width={508} height={1100} sizes="(max-width: 900px) 45vw, 300px" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className={styles.howItWorks}>
          <h3>Jak wygląda tydzień współpracy?</h3>
          <div className={styles.weekGrid}>
            {week.map((w) => (
              <div key={w.day} className={styles.weekItem}>
                <strong>{w.day}</strong>
                <p>{w.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div style={{backgroundColor: 'rgba(255, 69, 0, 0.05)', padding: '3rem', borderRadius: '16px', margin: '4rem 0'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem'}}>
            <ShieldCheck size={32} color="var(--primary)" />
            <h3 style={{margin: 0}}>Jak układam plan pod ból kręgosłupa online?</h3>
          </div>
          <p style={{lineHeight: '1.6'}}>
            Często pytacie: <em>&quot;Jak ułożysz mi bezpieczny plan bez wizyty w gabinecie?&quot;</em> Jako fizjoterapeuta podchodzę do tego rygorystycznie:
          </p>
          <ul style={{marginTop: '1rem', lineHeight: '1.8', paddingLeft: '1.5rem'}}>
            <li>Przeprowadzam z Tobą pogłębiony <strong>wywiad wideo</strong> na starcie współpracy.</li>
            <li>Poproszę Cię o nagranie konkretnych testów ruchowych w domu.</li>
            <li>Jeśli po analizie uznam, że Twój przypadek wymaga pracy z fizjoterapeutą na żywo, <strong>powiem Ci to otwarcie</strong> już na rozmowie.</li>
          </ul>
        </div>

        <div className={styles.howItWorks}>
          <h3>Jak zacząć?</h3>
          <div className={styles.steps}>
            {steps.map((s, i) => (
              <div key={s.title} className={styles.step}>
                <div className={styles.stepNumber}>{i + 1}</div>
                <h4>{s.title}</h4>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.cta} style={{
          textAlign: 'center',
          padding: '4rem 2rem',
          backgroundColor: 'rgba(23, 23, 23, 0.9)',
          border: '2px solid var(--primary)',
          boxShadow: '0 10px 30px rgba(252, 163, 17, 0.15)',
          borderRadius: '16px',
          marginTop: '4rem'
        }}>
          <h3 style={{fontSize: '2rem', marginBottom: '1rem', color: '#fff'}}>Zacznijmy od rozmowy</h3>
          <p style={{fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto 2rem', color: '#d1d5db', lineHeight: '1.6'}}>
            Zarezerwuj 15 minut w moim kalendarzu. Pokażę Ci aplikację od środka i sprawdzimy, czy prowadzenie online pasuje do Twojego celu i trybu dnia.
          </p>
          <CalendlyCTA ctaSource="online_final" serviceType="online" ctaLabel="Umów rozmowę" className={styles.heroCta}>
            <CalendarCheck size={24} />
            Umów rozmowę
          </CalendlyCTA>
        </div>
      </div>
    </section>
  );
};

export default OnlineTrainingClient;
