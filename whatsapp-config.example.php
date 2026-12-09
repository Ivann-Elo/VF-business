<?php
// À copier sur le serveur dans /home/www/whatsapp-config.php (HORS de public/)
// pour que rsync --delete ne le supprime pas et qu'il ne soit jamais servi.
return [
    'phone_number_id' => '1465985326597596',               // numéro +33 6 11 22 06 73
    'access_token'    => 'JETON_PERMANENT_UTILISATEUR_SYSTEME',
    'recipient'       => '33612345678',                // votre mobile, format international sans +
    'template_name'   => 'nouveau_lead',
    'company_name'    => 'VF Business',
    'template_lang'   => 'fr',
    'allowed_origins' => ['https://votre-domaine.fr', 'https://www.votre-domaine.fr'],
];
