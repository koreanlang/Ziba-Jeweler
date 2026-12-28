// Məxfilik siyasəti, üç dildə. Saytın işləmə qaydası dəyişəndə bu mətni də yeniləyin.
export const POLICY_DATE = '28.12.2026';
export const POLICY = {
  az: n => ['Məxfilik siyasəti', `Bu səhifə ${n} saytının hansı məlumatı topladığını, nə üçün istifadə etdiyini və ona kimin baxa bildiyini izah edir. Sayta hesab açmadan baxmaq olar.`, [
    ['Hansı məlumatı toplayırıq', ['Hesab: adınız, e-poçtunuz və ya Google hesabınızın adı və ünvanı. Google şifrəniz bizə verilmir.', 'Müqavilə: ad, telefon, istəsəniz e-poçt və Instagram və ya Facebook ünvanı, imzanızın şəkli və imzalama tarixi.', 'Sifariş: məhsul, ölçü, istəkləriniz, tarix və əlavə etdiyiniz şəkil.', 'Yazışma: usta ilə mesajlarınız və göndərdiyiniz fayllar.', 'Bəyəndiyiniz məhsullar.']],
    ['Nə üçün istifadə edirik', ['Sifarişi hazırlamaq, qiymət və tarixi razılaşdırmaq, sizinlə əlaqə saxlamaq, müqaviləni və sertifikatı təsdiqləmək üçün. Məlumatınızı satmırıq, reklam üçün istifadə etmirik, saytda reklam izləyicisi yoxdur.']],
    ['Kim görür', ['Yalnız siz, usta və saytı idarə edən şəxs. Başqa müştərilər sizin adınızı, sifarişinizi və yazışmanızı görmür.', 'Sertifikat nömrəsini bilən hər kəs məhsulun məlumatını yoxlaya bilər, amma orada müştərinin adı yazılmır.']],
    ['Harada saxlanılır', ['Sayt Google Firebase xidmətində işləyir. Sifariş, mesaj və fayllar Avropadakı serverlərdə saxlanılır. Hesaba giriş məlumatını Google ABŞ-da da emal edə bilər. Şriftlər Google serverindən yüklənir, bu zaman Google IP ünvanınızı görür.']],
    ['Brauzerinizdə nə qalır', ['Seçdiyiniz dil və rəng, giriş vəziyyəti və tez açılması üçün məhsul şəkilləri. Bunları brauzerin parametrlərindən silə bilərsiniz.']],
    ['Nə qədər saxlanılır', ['Hesabınız olduğu müddətdə. Silinməsini istəsəniz, məlumatı silirik. Tamamlanmış sifariş və müqavilə qanunun tələb etdiyi müddət ərzində saxlanıla bilər.']],
    ['Hüquqlarınız', ['Əlaqə məlumatınızı "Hesab" bölməsində dəyişə, öz mesajlarınızı silə bilərsiniz. Məlumatınızın surətini almaq və ya hesabı sildirmək üçün saytda ustaya yazın və ya bizimlə Instagram vasitəsilə əlaqə saxlayın.']],
    ['Uşaqlar', ['Hesab açmaq və sifariş vermək 18 yaşdan yuxarı şəxslər üçündür.']],
    ['Dəyişikliklər', ['Siyasət dəyişəndə yeni mətn və tarix bu səhifədə göstərilir.']]], 'Son yenilənmə'],
  en: n => ['Privacy policy', `This page explains what information the ${n} website collects, why, and who can see it. You can browse the site without an account.`, [
    ['What we collect', ['Account: your name and email, or the name and address of your Google account. We never receive your Google password.', 'Contract: name, phone, and if you wish an email and an Instagram or Facebook address, a picture of your signature and the signing date.', 'Orders: the piece, size, your wishes, dates and any picture you add.', 'Messages: your conversation with the jeweller and the files you send.', 'The pieces you mark as favourites.']],
    ['Why we use it', ['To make your order, agree on price and date, contact you, and confirm the contract and certificate. We do not sell your information or use it for advertising, and the site has no advertising trackers.']],
    ['Who can see it', ['Only you, the jeweller and the person who runs the site. Other customers cannot see your name, orders or messages.', 'Anyone who knows a certificate number can check the details of the piece, but the customer’s name is not shown there.']],
    ['Where it is kept', ['The site runs on Google Firebase. Orders, messages and files are stored on servers in Europe. Google may also process sign-in data in the USA. Fonts load from Google’s servers, so Google sees your IP address.']],
    ['What stays in your browser', ['Your chosen language and colour, your sign-in state, and product pictures so that pages open faster. You can clear these in your browser settings.']],
    ['How long we keep it', ['For as long as you have an account. If you ask us to delete it, we do. Completed orders and contracts may be kept for as long as the law requires.']],
    ['Your rights', ['You can change your contact details under "Account" and delete your own messages. To get a copy of your information or have your account deleted, message the jeweller on the site or contact us on Instagram.']],
    ['Children', ['Accounts and orders are for people aged 18 or over.']],
    ['Changes', ['When this policy changes, the new text and date appear on this page.']]], 'Last updated'],
  ru: n => ['Политика конфиденциальности', `Здесь описано, какие данные собирает сайт ${n}, зачем и кто их видит. Просматривать сайт можно без аккаунта.`, [
    ['Какие данные мы собираем', ['Аккаунт: имя и почта либо имя и адрес вашего аккаунта Google. Пароль от Google мы не получаем.', 'Договор: имя, телефон, по желанию почта и адрес Instagram или Facebook, изображение подписи и дата подписания.', 'Заказ: изделие, размер, пожелания, даты и добавленное вами фото.', 'Переписка: сообщения мастеру и отправленные файлы.', 'Изделия, добавленные в избранное.']],
    ['Зачем они нужны', ['Чтобы выполнить заказ, согласовать цену и срок, связаться с вами, подтвердить договор и сертификат. Мы не продаём данные и не используем их для рекламы, рекламных трекеров на сайте нет.']],
    ['Кто их видит', ['Только вы, мастер и человек, который ведёт сайт. Другие клиенты не видят ваше имя, заказы и переписку.', 'Любой, кто знает номер сертификата, может проверить данные изделия, но имя клиента там не указано.']],
    ['Где они хранятся', ['Сайт работает на Google Firebase. Заказы, сообщения и файлы хранятся на серверах в Европе. Данные для входа Google может обрабатывать и в США. Шрифты загружаются с серверов Google, при этом Google видит ваш IP-адрес.']],
    ['Что остаётся в браузере', ['Выбранные язык и цвет, состояние входа и фотографии изделий для быстрой загрузки. Их можно удалить в настройках браузера.']],
    ['Сколько они хранятся', ['Пока у вас есть аккаунт. По вашей просьбе мы удаляем данные. Выполненные заказы и договоры могут храниться столько, сколько требует закон.']],
    ['Ваши права', ['Контакты можно изменить в разделе «Профиль», свои сообщения можно удалить. Чтобы получить копию данных или удалить аккаунт, напишите мастеру на сайте или свяжитесь с нами в Instagram.']],
    ['Дети', ['Аккаунт и заказы доступны лицам старше 18 лет.']],
    ['Изменения', ['Если политика изменится, новый текст и дата появятся на этой странице.']]], 'Обновлено']
};
