import TrainerSectionClient from './client/TrainerSectionClient';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    absolute: 'Trening Personalny Łódź | Just Gym | I. Maruszewski',
  },
  description: "Trening personalny w Łodzi na siłowni Just Gym (ul. Gojawiczyńskiej) prowadzony przez fizjoterapeutę. Zobacz, jak wygląda współpraca, i zarezerwuj termin.",
  keywords: "trening personalny Łódź, indywidualne treningi Łódź, trener Just Gym Łódź, ćwiczenia z fizjoterapeutą",
  openGraph: {
     title: "Trening Personalny Łódź | Just Gym",
    description: "Certyfikowany trener personalny w Łodzi z doświadczeniem fizjoterapeuty. Skuteczne indywidualne plany treningowe, wsparcie dietetyczne i treningi na siłowni Just Gym.",
    url: "https://www.najlepszytrening.pl/trener-personalny-lodz",
    type: "website",  
    images: [
      {
        url: "/images/trainer-about.webp",
        width: 1200,
        height: 630,
        alt: "Ireneusz Maruszewski - profesjonalny trener personalny w Łodzi"
      }
    ]
  },
  robots: {
    index: false,
    follow: true,
  }
};

export default function TrainerPage() {
  return <TrainerSectionClient />;
}