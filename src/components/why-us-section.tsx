import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Zap, CheckCircle, Percent } from "lucide-react";

const benefits = [
  {
    icon: <Percent className="h-8 w-8 text-primary" />,
    title: "Preços Baixos",
    description: "Monitoramos os preços para garantir que você encontre as melhores ofertas da internet.",
  },
  {
    icon: <CheckCircle className="h-8 w-8 text-primary" />,
    title: "Curadoria Especializada",
    description: "Nossa equipe seleciona apenas produtos de alta qualidade e com boas avaliações.",
  },
  {
    icon: <Zap className="h-8 w-8 text-primary" />,
    title: "Atualizações Diárias",
    description: "Novas ofertas e produtos são adicionados todos os dias para você não perder nada.",
  },
];

export function WhyUsSection() {
  return (
    <section className="py-12 md:py-20">
      <div className="container">
        <h2 className="mb-8 text-center text-3xl font-bold md:text-4xl">
          Por que comprar aqui?
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {benefits.map((benefit) => (
            <Card key={benefit.title} className="text-center">
              <CardHeader>
                <div className="mb-4 flex justify-center">{benefit.icon}</div>
                <CardTitle>{benefit.title}</CardTitle>
                <CardDescription className="pt-2">{benefit.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
