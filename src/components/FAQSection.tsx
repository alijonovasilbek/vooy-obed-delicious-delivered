import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";
import { useInView } from "./useInView";

const faqs = [
  {
    q: "Buyurtmani qanday beriş mumkin?",
    a: "Telegram orqali @vooyobedadmin ga yozing. Biz tezda javob beramiz!",
  },
  {
    q: "Yetkazib beriş qaysi hududlarga amalga oşiriladi?",
    a: "Hozirda Toşkent şahri böylab yetkazib beriş xizmatini körsatamiz. Yangi hududlar qöşilmoqda.",
  },
  {
    q: "Minimal buyurtma summasi qança?",
    a: "Minimal buyurtma summasi 40 000 söm. Har bir set tarkibida taom, non, salat va suv bonus sifatida beriladi.",
  },
  {
    q: "Yetkazib beriş bepulmi?",
    a: "11:30 gaça buyurtma berganlarga yetkazib beriş — TEKIN! Undan keyin berilgan buyurtmalar uçun yetkazib beriş pullik. Töliq ma'lumot uçun @vooyobedadmin ga yozing.",
  },
  {
    q: "Taomnoma har kuni özgaradimi?",
    a: "Ha, har kuni yangi taomnoma tayyorlanadi. Bugungi menyuni Telegram kanalimizda körişingiz mumkin.",
  },
  {
    q: "Tölov qanday usulda amalga oşiriladi?",
    a: "Naqd pul, Click, Payme, bank kartasi va bank ötkazmasi orqali tölaş mumkin.",
  },
  {
    q: "Yakşanba kunlari ham işlaysizmi?",
    a: "Yöq. Har yakşanba — tozalik kuni! Bu kunda zakazlar qabul qilinmaydi. Dam oliş kunimizni tuşunganingiz uçun rahmat 🧹",
  },
];

const FAQSection = () => {
  const { ref, isInView } = useInView();

  return (
    <section id="faq" className="section-padding bg-background relative z-10" ref={ref}>
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-primary font-semibold text-sm mb-2">
            <HelpCircle size={16} />
            FAQ
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Tez-tez söraladigan savollar
          </h2>
          <p className="text-muted-foreground text-lg">
            Savollaringiz bormi? Bizda javoblar bor.
          </p>
        </div>

        <Accordion
          type="single"
          collapsible
          className={`${isInView ? "animate-fade-up" : "opacity-0"}`}
        >
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="border-border/50">
              <AccordionTrigger className="text-left font-semibold hover:text-primary transition-colors py-5">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div
          className={`text-center mt-12 ${isInView ? "animate-fade-up" : "opacity-0"}`}
          style={{ animationDelay: "0.3s" }}
        >
          <p className="text-muted-foreground mb-4">
            Hali ham savollaringiz bormi? Biz yordam berişga tayyormiz.
          </p>
          <a
            href="#contact"
            className="inline-flex bg-primary text-primary-foreground px-8 py-3.5 rounded-full font-bold hover:scale-105 transition-transform"
          >
            Boğlaniş
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
