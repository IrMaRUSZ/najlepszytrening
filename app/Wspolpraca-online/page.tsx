import { Metadata } from 'next';
import OnlineTrainingClient from './client/OnlineTrainingClient';

export const metadata: Metadata = {
  title: {
    absolute: "Współpraca Online z Trenerem | Autorska Aplikacja"
  },
  description: "Prowadzenie online przez trenera i fizjoterapeutę w autorskiej aplikacji: plan z filmami instruktażowymi, progres 1RM, dieta, pomiary, synchronizacja z Apple Zdrowie i cotygodniowy raport.",
  keywords: "trening online, trener personalny online, autorska aplikacja treningowa, wsparcie treningowe, prowadzenie online, maruszew aplikacja",
  openGraph: {
    title: "Współpraca Online na wyższym poziomie | Najlepszy Trening",
    description: "Plan, dieta, pomiary i kontakt z trenerem w jednej aplikacji. Progres 1RM, wolumen tygodniowy, synchronizacja z zegarkiem i raport co tydzień.",
    url: "https://www.najlepszytrening.pl/Wspolpraca-online",
    type: "website",
    images: [
      {
        url: "/images/online/home.jpg",
        width: 508,
        height: 1100,
        alt: "Autorska aplikacja treningowa do współpracy online - Maruszew"
      }
    ]
  },
  alternates: {
    canonical: 'https://www.najlepszytrening.pl/Wspolpraca-online'
  }
};

export default function OnlineTrainingPage() {
  return <OnlineTrainingClient />;
}