# CLOUD

În cadrul proiectului de monitorizare a serelor, *`Departamentul Cloud și infrastructură`* trebuie să configureze serverul care va găzdui aplicația web.

Pentru crearea serverului s-a accesat site-ul companiei [Contabo GmbH](https://contabo.com/en/vps/) și s-a cumpărat o mașină virtuală (*`VPS`* - *`Virtual Private Server`*). Configurația ecesteia este următoarea:

- 4 nuclee de procesare
- 4 GB memorie RAM
- 100 GB NVMe SSD
- sistem de operare AlmaLinux 9.4.

Logarea la mașina virtuală se va face folosind aplicația *`PuTTY`*, datele necesare (adresa IP și parola) fiind comunicate la începutul activității în cadrul departamentului.

Activitatea departamentului va presupune pregătirea mașinii virtuale pentru a putea găzdui aplicația web creată în cadrul proiectului.

## Activități preconizate

1. Setarea conectării cu PuTTY
2. Crearea unui utilizator
3. Configurarea WinSCP pentru transferul de fișiere
4. Instalare *`nano`*. Familiarizare cu utilizarea acestuia.
5. Configurarea *`firewall`*-ului (serviciul *`firewalld`*). Deschiderea porturilor necesare: 80, 443, 5050 (pentru serverul *`Express`*), etc.
6. Instalarea și configurarea serviciului *`httpd`* (*`Apache`*)
7. Instalarea și configurarea serverului *`MySQL`*
8. Instalarea și configurarea interpretorului *`PHP`*
9. Instalarea și configurarea aplicației web *`phpMyAdmin`*
10. Instalarea *`Node.js`*
11. Instalarea și configurarea interpretorului *`Python`* 
12. Instalare *`certbot`*: (*`Let's Encrypt`*)

## Observații: 

1. O parte dintre instalările care trebuie realizate au fost prezentate înntr-un proiect derulat în cadrul IAP (*`Crearea aplicațiilor în cloud`*:
 [IAP75](https://contabo.com/en/vps/](https://infoap.ro/cursuri/claroline/course/index.php?cid=IAP75)).
2. Pentru fiecare activitate, se va accesa o aplicație de AI (ChatGPT de exemplu) și se va crea un prompt pentru a primi indicațiile necesare. Promptul trebuie scris astfel încât, pe lângă detaliile legate de instalare, să se dea o soluție de testare a funcționării componentei instalate.
3. Pentru a putea aprofunda aspectele mai complexe legate de configurarea mașinilor virtuale, o soluție ar putea fi crearea unui cont pe site-ul companiei Oracle ([OCI](https://www.oracle.com/cloud/)). După crearea contului se va putea creea gratuit o mașină virtuală având caracteristici similare celei cumpărate de la Contabo. Informații privind crearea unei mașini folosind Oracle pot fi găsite tot în cursul *`Crearea aplicațiilor în cloud`*.
