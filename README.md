# QKMF – Menaxhimi i mjekëve, pacientëve dhe termineve

## Përshkrimi
QKMF është një aplikacion demonstrues web për menaxhimin e mjekëve, pacientëve dhe termineve mjekësore. Projekti është krijuar për qëllime shkollore.

## Funksionet
- Ballina me statistika.
- Regjistrimi dhe kërkimi i mjekëve.
- Regjistrimi dhe kërkimi i pacientëve.
- Caktimi dhe fshirja e termineve.
- Kontrolli që i njëjti mjek të mos ketë dy termine në të njëjtën datë dhe orë.
- Ruajtja e të dhënave në shfletues përmes `localStorage`.
- Dizajn që përshtatet me telefon dhe kompjuter.

## Teknologjitë
- HTML5 – struktura.
- CSS3 – dizajni.
- JavaScript – funksionaliteti.
- GitHub Pages – publikimi i versionit demonstrues.

## Si hapet lokalisht
1. Shkarko ose nxirre ZIP-in.
2. Hape folderin `QKMF_Projekti`.
3. Kliko dy herë `index.html` ose hape me shfletues.
4. Shto disa të dhëna shembull për ta testuar.

## Publikimi në GitHub Pages
1. Krijo një repository të ri në GitHub.
2. Ngarko përmbajtjen e këtij folderi në repository.
3. Hape **Settings → Pages**.
4. Te **Build and deployment**, zgjidh **Deploy from a branch**.
5. Zgjidh branch `main` dhe folderin `/ (root)`, pastaj ruaje.
6. Prit derisa GitHub Pages ta publikojë faqen dhe kopjo lidhjen.

## Shënim teknik dhe privatësie
Ky version përdor `localStorage`, prandaj të dhënat ruhen vetëm në shfletuesin dhe pajisjen ku është hapur aplikacioni. Nuk ka server, hyrje përdoruesish ose databazë të përbashkët. Mos vendos të dhëna reale të pacientëve ose informacione shëndetësore. Për përdorim real do të nevojiteshin server i sigurt, databazë, autentikim dhe masa të përshtatshme për mbrojtjen e të dhënave.
