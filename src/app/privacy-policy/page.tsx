export default function PrivacyPolicyPage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="prose mx-auto dark:prose-invert">
        <h1>Política de Privacidade</h1>
        <p>
          <em>Última atualização: {new Date().toLocaleDateString('pt-BR')}</em>
        </p>

        <h2>1. Introdução</h2>
        <p>
          Bem-vindo à HotForge Deals. A sua privacidade é importante para nós. Esta política de privacidade explica como coletamos, usamos, divulgamos e protegemos suas informações quando você visita nosso site.
        </p>

        <h2>2. Coleta de Informações</h2>
        <p>
          Não coletamos informações de identificação pessoal, como nome ou e-mail, pois não temos um sistema de registro ou login de usuários.
        </p>
        <p>
          Podemos coletar informações não pessoais que seu navegador envia sempre que você visita nosso site. Estes dados podem incluir informações como o endereço de Protocolo de Internet ("IP") do seu computador, tipo de navegador, versão do navegador, as páginas do nosso site que você visita, a hora e a data da sua visita, o tempo gasto nessas páginas e outras estatísticas.
        </p>

        <h2>3. Links de Afiliados</h2>
        <p>
          Nosso site contém links de afiliados. Se você clicar em um link de afiliado e fizer uma compra, podemos receber uma comissão sem custo adicional para você. Os sites de terceiros para os quais direcionamos têm suas próprias políticas de privacidade. Não nos responsabilizamos pelas práticas de privacidade desses outros sites.
        </p>
        
        <h2>4. Cookies</h2>
        <p>
          Podemos usar cookies para coletar informações e melhorar sua experiência em nosso site. Você tem a opção de aceitar ou recusar esses cookies. Se você optar por recusar nossos cookies, talvez não consiga usar algumas partes do nosso Serviço.
        </p>
        
        <h2>5. Alterações a Esta Política de Privacidade</h2>
        <p>
          Podemos atualizar nossa Política de Privacidade de tempos em tempos. Aconselhamos que você revise esta página periodicamente para quaisquer alterações. Iremos notificá-lo de quaisquer alterações, publicando a nova Política de Privacidade nesta página.
        </p>

        <h2>6. Contato</h2>
        <p>
          Se você tiver alguma dúvida sobre esta Política de Privacidade, entre em contato conosco (adicione um método de contato aqui, se aplicável).
        </p>
      </div>
    </div>
  );
}
