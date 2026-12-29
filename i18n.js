// Dillər. Saytın mətni Azərbaycan dilində yazılır, burada ingilis və rus qarşılığı var: [az, en, ru].
// Tərcüməsi olmayan mətn (ustanın yazdıqları, mesajlar, müqavilə) olduğu kimi qalır.
const D = `
Ana səhifə|Home|Главная
Kataloq|Catalogue|Каталог
Bölmələr|Sections|Разделы
Sifarişlər|Orders|Заказы
Mesajlar|Messages|Сообщения
Hesab|Account|Профиль
Daxil ol|Sign in|Войти
İdarə|Manage|Управление
Göy|Blue|Синий
Bordo|Burgundy|Бордо
Yaşıl|Green|Зелёный
Göy mod|Blue theme|Синяя тема
Bordo mod|Burgundy theme|Бордовая тема
Yaşıl mod|Green theme|Зелёная тема
Səhifənin rəngi|Page colour|Цвет страницы
Dil|Language|Язык
Əsas|Main|Главное
Əlaqə|Contact|Контакты
Ustaya yaz|Message the jeweller|Написать мастеру
Əlaqə məlumatını əlavə et|Add contact details|Добавить контакты
Məxfilik siyasəti|Privacy policy|Политика конфиденциальности
Sertifikatı yoxla|Check a certificate|Проверить сертификат
Əl işi zərgərlik. Hazır məhsullara baxın, bəyəndiyinizi sifariş edin və ya öz fikrinizi yazın.|Handmade jewellery. Browse finished pieces, order the one you like, or tell us your own idea.|Украшения ручной работы. Посмотрите готовые изделия, закажите понравившееся или опишите свою идею.
Hər məhsulun materialı, çəkisi və ölçüsü kataloqda yazılır. Qiymət və təhvil tarixi işə başlamazdan əvvəl sizinlə razılaşdırılır.|The catalogue lists the material, weight and size of every piece. Price and delivery date are agreed with you before work begins.|В каталоге указаны материал, вес и размер каждого изделия. Цена и срок согласуются с вами до начала работы.
Kataloqu vərəqlə|Browse the catalogue|Листать каталог
Görünüşü dəyiş|Change the look|Изменить вид
Fərdi sifariş|Custom order|Индивидуальный заказ
Portfolio|Portfolio|Портфолио
Məhsul əlavə et|Add a product|Добавить изделие
Əvvəlki məhsullar|Previous products|Предыдущие изделия
Növbəti məhsullar|Next products|Следующие изделия
Portfolioda hələ məhsul yoxdur.|There are no pieces in the portfolio yet.|В портфолио пока нет изделий.
Məhsullar tezliklə burada görünəcək|Pieces will appear here soon|Скоро здесь появятся изделия
Hərəkəti dayandır|Pause the slideshow|Остановить показ
Hərəkəti davam etdir|Resume the slideshow|Продолжить показ
Sifariş necə gedir|How ordering works|Как проходит заказ
Seçin|Choose|Выберите
Kataloqdan və ya öz fikriniz|From the catalogue or your own idea|Из каталога или своя идея
Sifariş verin|Order|Закажите
Ölçü və istəkləriniz|Your size and wishes|Размер и пожелания
Razılaşın|Agree|Согласуйте
Qiymət və təhvil tarixi|Price and delivery date|Цена и срок
Təhvil alın|Receive|Получите
Hazır məhsul|The finished piece|Готовое изделие
Hamısı|All|Все
Bəyəndiklərim|My favourites|Избранное
Ad, material, daş|Name, material, stone|Название, материал, камень
Kataloqda axtar|Search the catalogue|Поиск по каталогу
Albom|Album|Альбом
Siyahı|List|Список
Hələ heç nə bəyənməmisiniz. Məhsulun yanındakı ürəyə basın.|You have no favourites yet. Tap the heart next to a piece.|Избранного пока нет. Нажмите на сердечко рядом с изделием.
Bu seçimə uyğun məhsul yoxdur.|Nothing matches this selection.|По этому запросу ничего нет.
Kataloq hələ boşdur.|The catalogue is empty for now.|Каталог пока пуст.
Bütün məhsulları göstər|Show all pieces|Показать все изделия
Albom. Sol və sağ oxla vərəqləyin|Album. Turn pages with the left and right arrows|Альбом. Листайте стрелками влево и вправо
Əvvəlki səhifə|Previous page|Предыдущая страница
Növbəti səhifə|Next page|Следующая страница
Qabıq|Cover|Обложка
Üz qabığı|Front cover|Обложка
Arxa qabıq|Back cover|Задняя обложка
Material|Material|Материал
Daş|Stone|Камень
Çəki|Weight|Вес
Ölçü|Size|Размер
Qiymət razılaşma ilə|Price on request|Цена по договорённости
Sifariş ver|Order|Заказать
Dəyiş|Edit|Изменить
Sual ver|Ask a question|Задать вопрос
Bağla|Close|Закрыть
Üzük|Ring|Кольцо
Nişan üzüyü|Engagement ring|Помолвочное кольцо
Nikah üzüyü|Wedding ring|Обручальное кольцо
Sırğa|Earrings|Серьги
Boyunbağı|Necklace|Колье
Kulon|Pendant|Кулон
Zəncir|Chain|Цепочка
Qolbaq|Bracelet|Браслет
Bilərzik|Bangle|Жёсткий браслет
Broş|Brooch|Брошь
Ayaq qolbağı|Anklet|Браслет на ногу
Pirsinq|Piercing|Пирсинг
Qol düyməsi|Cufflinks|Запонки
Saat|Watch|Часы
Təsbeh|Prayer beads|Чётки
Uşaq üçün|For children|Для детей
Komplekt|Set|Комплект
Digər|Other|Другое
Qeydiyyat və ya giriş|Sign up or sign in|Регистрация или вход
Baxmaq üçün hesab lazım deyil. Bəyənmək, sifariş vermək və yazışmaq üçün bir dəfə qeydiyyatdan keçin.|You can browse without an account. Sign up once to save favourites, order and send messages.|Для просмотра аккаунт не нужен. Зарегистрируйтесь один раз, чтобы сохранять избранное, заказывать и писать.
Google (Gmail) ilə davam et|Continue with Google (Gmail)|Продолжить с Google (Gmail)
Facebook ilə davam et|Continue with Facebook|Продолжить с Facebook
telefonla|by phone|по телефону
Telefon nömrəsi|Phone number|Номер телефона
SMS göndər|Send SMS|Отправить SMS
e-poçtla|by email|по эл. почте
E-poçt|Email|Эл. почта
Şifrə|Password|Пароль
Qeydiyyatdan keç|Sign up|Зарегистрироваться
Şifrəni unutdum|Forgot password|Забыли пароль
Instagram ünvanınızı növbəti addımda əlavə edə bilərsiniz.|You can add your Instagram in the next step.|Instagram можно указать на следующем шаге.
Instagram ünvanınızı növbəti addımda əlavə edə bilərsiniz. Sınaq rejimində real giriş açılmır, hesab bu brauzerdə yaranır.|You can add your Instagram in the next step. In trial mode there is no real sign-in; the account exists only in this browser.|Instagram можно указать на следующем шаге. В пробном режиме настоящего входа нет, аккаунт создаётся в этом браузере.
Davam etməklə qəbul edirsiniz:|By continuing you accept the|Продолжая, вы принимаете:
Kodu yazın|Enter the code|Введите код
SMS kodu|SMS code|Код из SMS
Təsdiqlə|Confirm|Подтвердить
Müqavilə|Contract|Договор
Sifariş verməzdən əvvəl müqaviləni oxuyub imzalayın. Bir nüsxəsi hesabınızda qalır.|Read and sign the contract before ordering. A copy stays in your account.|Прочитайте и подпишите договор перед заказом. Копия останется в вашем профиле.
Müqavilənin mətni Azərbaycan dilindədir.|The contract is written in Azerbaijani.|Договор составлен на азербайджанском языке.
Ad və soyad|Full name|Имя и фамилия
Telefon|Phone|Телефон
E-poçt (istəyə bağlı)|Email (optional)|Эл. почта (по желанию)
Instagram və ya Facebook (istəyə bağlı)|Instagram or Facebook (optional)|Instagram или Facebook (по желанию)
Instagram və ya Facebook|Instagram or Facebook|Instagram или Facebook
İmzanız|Your signature|Ваша подпись
Barmaqla və ya siçanla imzalayın|Sign with your finger or mouse|Подпишите пальцем или мышью
İmzanı təmizlə|Clear signature|Очистить подпись
Müqaviləni oxudum və şərtləri qəbul edirəm.|I have read the contract and accept its terms.|Я прочитал(а) договор и принимаю условия.
Sonra|Later|Позже
İmzala|Sign|Подписать
İmza sahəsində imza atın.|Please sign in the signature box.|Поставьте подпись в поле.
Müqavilə imzalandı|Contract signed|Договор подписан
İmzaladı:|Signed by:|Подписал(а):
İmza|Signature|Подпись
Çap et və ya PDF saxla|Print or save as PDF|Печать или сохранить PDF
Nə istədiyinizi yazın, varsa şəkil əlavə edin. Usta qiymət və tarix təklif edəcək.|Tell us what you want and add a picture if you have one. The jeweller will suggest a price and date.|Опишите, что вы хотите, и добавьте фото, если есть. Мастер предложит цену и срок.
Nə hazırlansın|What should be made|Что изготовить
Məsələn, iki daşlı sırğa|For example, earrings with two stones|Например, серьги с двумя камнями
Məsələn, 17 mm|For example, 17 mm|Например, 17 мм
Say|Quantity|Количество
Üzük ölçüsü üçün sizə uyğun üzüyün daxili diametrini millimetrlə ölçün. Bilmirsinizsə, boş saxlayın.|For a ring size, measure the inner diameter of a ring that fits you, in millimetres. Leave it empty if you don't know.|Для размера кольца измерьте внутренний диаметр подходящего вам кольца в миллиметрах. Если не знаете, оставьте пустым.
İstəkləriniz|Your wishes|Ваши пожелания
Material, daş, həkk olunacaq yazı|Material, stone, engraving|Материал, камень, гравировка
Material, daş, həkk olunacaq yazı, təxmini büdcə|Material, stone, engraving, approximate budget|Материал, камень, гравировка, примерный бюджет
Təhvil tarixi, nə vaxta lazımdır (istəyə bağlı)|Delivery date, when you need it (optional)|Срок, к какой дате нужно (по желанию)
Təqvimdən seçin|Pick from the calendar|Выберите в календаре
Şəkil (istəyə bağlı)|Picture (optional)|Фото (по желанию)
İmtina|Cancel|Отмена
Sifarişi göndər|Send order|Отправить заказ
Sifariş göndərildi|Order sent|Заказ отправлен
Tarixi sil|Clear date|Очистить дату
Əvvəlki ay|Previous month|Предыдущий месяц
Növbəti ay|Next month|Следующий месяц
B.e.|Mon|Пн
Ç.a.|Tue|Вт
Ç.|Wed|Ср
C.a.|Thu|Чт
C.|Fri|Пт
Ş.|Sat|Сб
B.|Sun|Вс
Yeni sifariş|New order|Новый заказ
Qiymət təklif olunub|Price offered|Цена предложена
Razılaşdırılıb|Agreed|Согласовано
Hazırlanır|In progress|Изготавливается
Hazırdır|Ready|Готово
Təhvil verilib|Delivered|Выдано
Ləğv edilib|Cancelled|Отменено
Müştəri|Customer|Клиент
İstək|Wishes|Пожелания
Lazım olduğu tarix|Needed by|Нужно к
Razılaşma qiyməti|Agreed price|Согласованная цена
Təhvil tarixi|Delivery date|Срок выдачи
Hazırlamağa başla|Start making|Начать работу
Təhvil verildi|Mark delivered|Выдано клиенту
Qiymət, AZN|Price, AZN|Цена, AZN
Təklif göndər|Send offer|Отправить предложение
Təklifi yenilə|Update offer|Обновить предложение
Şərtlərlə razıyam|I accept the terms|Согласен с условиями
Yaz|Message|Написать
Ləğv et|Cancel|Отменить
Sil|Delete|Удалить
Yox|No|Нет
Sifarişlərinizi görmək üçün daxil olun.|Sign in to see your orders.|Войдите, чтобы увидеть заказы.
Hələ sifariş gəlməyib.|No orders yet.|Заказов пока нет.
Hələ sifarişiniz yoxdur.|You have no orders yet.|У вас пока нет заказов.
Kataloqa bax|View the catalogue|Открыть каталог
Şərtlər təsdiqləndi|Terms accepted|Условия подтверждены
Qiyməti yazın|Enter the price|Укажите цену
Təklif göndərildi|Offer sent|Предложение отправлено
Bu sifariş ləğv edilsin?|Cancel this order?|Отменить этот заказ?
Sifariş ləğv edildi|Order cancelled|Заказ отменён
Sifariş siyahıdan həmişəlik silinsin?|Delete this order for good?|Удалить заказ навсегда?
Usta ilə yazışmaq üçün daxil olun. Yazışmanı yalnız siz və usta görür.|Sign in to message the jeweller. Only you and the jeweller see the conversation.|Войдите, чтобы написать мастеру. Переписку видите только вы и мастер.
Yazışmaya başlamaq üçün müqaviləni imzalayın.|Sign the contract to start messaging.|Подпишите договор, чтобы начать переписку.
Müqaviləyə bax|View the contract|Открыть договор
Soldan müştərini seçin.|Choose a customer on the left.|Выберите клиента слева.
Müştərilərə qayıt|Back to customers|К списку клиентов
Hələ mesaj yoxdur. İlk mesajı yazın.|No messages yet. Write the first one.|Сообщений пока нет. Напишите первое.
Hələ yazan olmayıb.|Nobody has written yet.|Пока никто не писал.
Mesaj yazın|Write a message|Напишите сообщение
Mesaj|Message|Сообщение
Göndər|Send|Отправить
Çıxar|Remove|Убрать
Şəkil, PDF və ya video|Picture, PDF or video|Фото, PDF или видео
Şəkil və ya PDF|Picture or PDF|Фото или PDF
Şəkil, PDF və ya video əlavə et|Add a picture, PDF or video|Добавить фото, PDF или видео
Şəkil və ya PDF əlavə et|Add a picture or PDF|Добавить фото или PDF
Şəkil, PDF və ya video seçin|Choose a picture, PDF or video|Выберите фото, PDF или видео
Video hələ göndərilmir. Şəkil və ya PDF seçin.|Video can't be sent yet. Choose a picture or PDF.|Видео пока нельзя отправить. Выберите фото или PDF.
Şəkli böyüt|Enlarge picture|Увеличить фото
Şəkil|Picture|Фото
yeni|new|новое
Mesaj hər iki tərəfdə silinsin?|Delete this message for both sides?|Удалить сообщение у обеих сторон?
Bu məhsul haqqında sualım var.|I have a question about this piece.|У меня вопрос об этом изделии.
İdarəyə keç|Go to Manage|Перейти к управлению
Qeydiyyatdan keçin: məhsulları bəyənin, sifariş verin, usta ilə yazışın.|Sign up to save favourites, order and message the jeweller.|Зарегистрируйтесь: сохраняйте избранное, заказывайте, пишите мастеру.
Yadda saxla|Save|Сохранить
Yadda saxlanıldı|Saved|Сохранено
Çıxış|Sign out|Выйти
Oxu|Read|Читать
Müqaviləni imzala|Sign the contract|Подписать договор
Kataloqda ürəyə basdığınız məhsullar burada yığılır.|Pieces you tap the heart on are collected here.|Здесь собираются изделия, отмеченные сердечком.
E-poçt və ya şifrə yanlışdır.|Wrong email or password.|Неверная почта или пароль.
Bu e-poçtla hesab var. "Daxil ol" düyməsini seçin.|This email already has an account. Choose "Sign in".|Аккаунт с этой почтой уже есть. Нажмите «Войти».
Şifrə ən azı 6 simvol olmalıdır.|The password needs at least 6 characters.|Пароль должен быть не короче 6 символов.
E-poçt ünvanı düzgün deyil.|The email address is not valid.|Неверный адрес почты.
Nömrəni +994 ilə yazın.|Write the number with +994.|Укажите номер с +994.
Kod yanlışdır.|Wrong code.|Неверный код.
Çox cəhd edildi. Bir az sonra yenidən yoxlayın.|Too many attempts. Try again a little later.|Слишком много попыток. Попробуйте позже.
Giriş pəncərəsi bağlandı.|The sign-in window was closed.|Окно входа закрыто.
Brauzer giriş pəncərəsini blokladı. İcazə verib yenidən basın.|The browser blocked the sign-in window. Allow it and press again.|Браузер заблокировал окно входа. Разрешите его и нажмите снова.
Bu giriş üsulu Firebase-də hələ aktiv edilməyib.|This sign-in method is not switched on yet.|Этот способ входа пока не включён.
Buna icazə yoxdur. Yenidən daxil olub yoxlayın.|This is not allowed. Sign in again and retry.|Нет доступа. Войдите заново и попробуйте ещё раз.
Fayl qəbul edilmədi: növü və ya ölçüsü uyğun deyil.|The file was not accepted: wrong type or size.|Файл не принят: неподходящий тип или размер.
Alınmadı. İnterneti yoxlayıb yenidən cəhd edin.|That didn't work. Check your connection and try again.|Не получилось. Проверьте интернет и попробуйте снова.
Nömrəni ölkə kodu ilə yazın, məsələn +994501234567.|Write the number with the country code, for example +994501234567.|Укажите номер с кодом страны, например +994501234567.
E-poçt və şifrəni yazın.|Enter your email and password.|Введите почту и пароль.
E-poçt ünvanını yazın.|Enter your email address.|Введите адрес почты.
Əvvəl e-poçtunuzu yazın.|Enter your email first.|Сначала введите почту.
Şifrəni yeniləmək üçün e-poçtunuza məktub göndərildi|We sent you an email to reset the password|Письмо для сброса пароля отправлено
Usta kimi daxil oldunuz|Signed in as the jeweller|Вы вошли как мастер
Sertifikat|Certificate|Сертификат
Sertifikatlar|Certificates|Сертификаты
Orijinallıq sertifikatı|Certificate of authenticity|Сертификат подлинности
Məhsul|Piece|Изделие
Sertifikat nömrəsi|Certificate number|Номер сертификата
Verilmə tarixi|Date of issue|Дата выдачи
Usta imzası|Jeweller's signature|Подпись мастера
Bu sertifikat məhsulu hazırlayanın təsdiqidir. Dövlət əyar damğasını və daşın laboratoriya hesabatını əvəz etmir.|This certificate is the maker's own confirmation. It does not replace a state hallmark or a laboratory report on the stone.|Сертификат является подтверждением изготовителя. Он не заменяет государственное пробирное клеймо и лабораторное заключение на камень.
Sertifikatın üzərindəki nömrəni yazın. Nömrə bazada varsa, məhsulun məlumatı açılacaq.|Enter the number printed on the certificate. If it is on record, the details of the piece will open.|Введите номер с сертификата. Если он есть в базе, откроются данные изделия.
Yoxla|Check|Проверить
Yoxlanır…|Checking…|Проверяем…
Bu sertifikat etibarlıdır|This certificate is valid|Сертификат действителен
Bu sertifikat ləğv edilib|This certificate has been revoked|Сертификат аннулирован
Bu nömrə ilə sertifikat tapılmadı. Nömrəni yenidən yoxlayın və ya ustaya yazın.|No certificate has this number. Check the number again or message the jeweller.|Сертификат с таким номером не найден. Проверьте номер или напишите мастеру.
Böyük aç və çap et|Open and print|Открыть и распечатать
Sertifikat ver|Issue certificate|Выдать сертификат
Yeni sertifikat|New certificate|Новый сертификат
Sertifikat verildi|Certificate issued|Сертификат выдан
Hələ sertifikat verilməyib.|No certificates have been issued yet.|Сертификаты ещё не выдавались.
Sayta girməmiş satdığınız məhsula da sertifikat verə bilərsiniz.|You can also issue a certificate for a piece sold outside the site.|Сертификат можно выдать и на изделие, проданное вне сайта.
Yalnız dəqiq bildiyiniz məlumatı yazın. Sertifikat verildikdən sonra dəyişdirilmir, yalnız ləğv edilir.|Write only what you know for certain. An issued certificate can't be edited, only revoked.|Указывайте только точные данные. Выданный сертификат нельзя изменить, только аннулировать.
Bu sertifikat ləğv edilsin? Yoxlayanlar onun etibarsız olduğunu görəcək.|Revoke this certificate? Anyone who checks it will see that it is not valid.|Аннулировать сертификат? При проверке будет видно, что он недействителен.
Etibarlı|Valid|Действителен
Məhsullar|Products|Изделия
Görünüş|Look|Оформление
Müştərilər|Customers|Клиенты
Bu bölmə yalnız ustaya açıqdır.|This section is for the jeweller only.|Этот раздел доступен только мастеру.
Usta kimi daxil ol|Sign in as the jeweller|Войти как мастер
Sıra kataloqdakı sıradır.|This is the order used in the catalogue.|Это порядок в каталоге.
Yuxarı apar|Move up|Выше
Aşağı apar|Move down|Ниже
Hələ məhsul yoxdur. İlk şəkli əlavə edin.|No products yet. Add the first picture.|Изделий пока нет. Добавьте первое фото.
Saytın adı|Site name|Название сайта
Ana səhifədəki qısa mətn|Short text on the home page|Короткий текст на главной
Ana səhifədə portfoliodakı məhsulların şəkilləri növbə ilə görünür.|The home page shows the portfolio pictures one after another.|На главной по очереди показываются изделия из портфолио.
Loqo (şəffaf fonlu PNG)|Logo (PNG with a transparent background)|Логотип (PNG с прозрачным фоном)
Loqonu dəyiş|Change logo|Сменить логотип
Rəng|Colour|Цвет
Sayt ilk açılanda hansı modda olsun|Theme when the site first opens|Тема при первом открытии
Müştəri yuxarıdakı üç rəngli düymə ilə özü də dəyişə bilir.|Customers can also change it with the three colour buttons above.|Клиент может сменить её тремя цветными кнопками сверху.
Növlər|Types|Виды
Məhsul növləri, hər sətirdə biri|Product types, one per line|Виды изделий, по одному в строке
Albomun adı|Album title|Название альбома
Vərəqin rəngi|Page colour of the album|Цвет страниц альбома
Ağ|White|Белый
İnci|Pearl|Жемчужный
Gümüş|Silver|Серебристый
Qara məxmər|Black velvet|Чёрный бархат
Səhifə düzülüşü|Page layout|Макет страницы
Hər səhifədə bir məhsul|One piece per page|Одно изделие на странице
Solda şəkil, sağda məlumat|Picture left, details right|Слева фото, справа описание
Başlıq şrifti|Heading font|Шрифт заголовков
Haqqında və əlaqə|About and contact|О нас и контакты
Haqqında|About|О нас
@ad və ya keçid|@name or link|@имя или ссылка
Ünvan|Address|Адрес
Görünüş yadda saxlanıldı|Look saved|Оформление сохранено
Satıcının tam adı, VÖEN və ünvanı|Seller's full name, tax ID and address|Полное имя, ИНН и адрес продавца
Müqavilədə {satıcı} yerinə yazılır|Replaces {satıcı} in the contract|Подставляется вместо {satıcı} в договоре
Müqavilənin mətni|Contract text|Текст договора
{satıcı}, {müştəri} və {tarix} avtomatik doldurulur. Mətni dəyişsəniz, müştərilər növbəti sifarişdən əvvəl yeni variantı imzalayır. Köhnə imzalar olduğu kimi qalır.|{satıcı}, {müştəri} and {tarix} are filled in automatically. If you change the text, customers sign the new version before their next order. Old signatures stay as they are.|{satıcı}, {müştəri} и {tarix} заполняются автоматически. Если изменить текст, клиенты подпишут новую версию перед следующим заказом. Старые подписи сохраняются.
İmzalanmış müqavilələr|Signed contracts|Подписанные договоры
Hələ yoxdur.|None yet.|Пока нет.
Müqavilə yadda saxlanıldı|Contract saved|Договор сохранён
Adsız|No name|Без имени
Əlaqə məlumatı yazılmayıb|No contact details|Контакты не указаны
Hələ qeydiyyatdan keçən yoxdur.|Nobody has signed up yet.|Пока никто не зарегистрировался.
Yeni məhsul|New product|Новое изделие
Məhsulu dəyiş|Edit product|Изменить изделие
Şəkillər|Pictures|Фотографии
Şəkil çək|Take a picture|Сделать фото
Qalereyadan seç|Choose from gallery|Выбрать из галереи
Ad|Name|Название
Növ|Type|Вид
Qiymət, AZN (boş: razılaşma ilə)|Price, AZN (empty: on request)|Цена, AZN (пусто: по договорённости)
Təsvir|Description|Описание
İngilis və rus dilində (istəyə bağlı)|In English and Russian (optional)|На английском и русском (по желанию)
Ad, ingiliscə|Name in English|Название на английском
Ad, rusca|Name in Russian|Название на русском
Təsvir, ingiliscə|Description in English|Описание на английском
Təsvir, rusca|Description in Russian|Описание на русском
Ana səhifədə, portfolioda göstər|Show on the home page, in the portfolio|Показывать на главной, в портфолио
Kataloqda göstər, sifariş qəbul et|Show in the catalogue and accept orders|Показывать в каталоге и принимать заказы
Saytda görünsün|Visible on the site|Показывать на сайте
3D görünüş|3D view|3D-вид
3D görünüş açılır…|Opening the 3D view…|Открываем 3D-вид…
3D görünüş açılmadı. Şəkillərə baxın.|The 3D view did not open. See the pictures.|3D-вид не открылся. Посмотрите фотографии.
Barmaqla və ya siçanla çevirin.|Turn it with a finger or the mouse.|Поворачивайте пальцем или мышью.
Şəkildən qurulub: görünməyən tərəflər təxminidir.|Built from a photo: the sides you can't see in it are approximate.|Построено по фото: невидимые на нём стороны приблизительны.
360° görünüş. Barmaqla və ya oxlarla çevirin|360° view. Turn it with a finger or the arrow keys|Вид 360°. Поворачивайте пальцем или стрелками
Şəkil əlavə edin, 3D görünüş özü qurulacaq.|Add a photo and the 3D view is built by itself.|Добавьте фото, 3D-вид построится сам.
Qalınlıq|Thickness|Толщина
Arxa tərəf|Back side|Обратная сторона
Öndəki kimi|Same as the front|Как спереди
Hamar metal|Plain metal|Гладкий металл
360° video seç|Choose a 360° video|Выбрать видео 360°
3D görünüşü sil|Delete the 3D view|Удалить 3D-вид
Hər tərəfi olduğu kimi göstərmək üçün məhsulu fırlanan altlığa qoyub bir tam dövrəni 8–15 saniyə çəkin. Telefon yerindən tərpənməsin.|To show every side as it really is, put the piece on a turntable and film one full turn for 8–15 seconds. Keep the phone still.|Чтобы показать все стороны как есть, поставьте изделие на поворотный столик и снимите один полный оборот за 8–15 секунд. Телефон держите неподвижно.
3D görünüş qurulan kimi yadda saxlanılacaq|It will be saved as soon as the 3D view is built|Сохранится, как только построится 3D-вид
STL faylım var|I have an STL file|У меня есть STL-файл
3D qur|Build 3D|Построить 3D
3D yenilə|Rebuild 3D|Обновить 3D
3D görünüş qurulur…|Building the 3D view…|Строим 3D-вид…
3D görünüş hazırdır. Çevirib yoxlayın, lazım olsa qalınlığı dəyişin.|The 3D view is ready. Turn it to check, and adjust the thickness if needed.|3D-вид готов. Поверните и проверьте, при необходимости измените толщину.
Bu şəkildə məhsul aydın seçilmədi. Düz fonda, yaxından çəkin.|The piece was not clear in this photo. Shoot it close up on a plain background.|Изделие на фото не распознано. Снимите его крупно на ровном фоне.
3D görünüş qurulmadı. İnterneti yoxlayıb "3D qur" düyməsini basın.|The 3D view was not built. Check the internet and press "Build 3D".|3D-вид не построен. Проверьте интернет и нажмите «Построить 3D».
Video hazırlanır…|Preparing the video…|Готовим видео…
360° görünüş hazırdır.|The 360° view is ready.|Вид 360° готов.
Video çox qısadır. Bir tam dövrəni 8–15 saniyə çəkin.|The video is too short. Film one full turn for 8–15 seconds.|Видео слишком короткое. Снимите полный оборот за 8–15 секунд.
Bu video açılmadı. MP4 formatında çəkib yenidən seçin.|This video did not open. Film it as MP4 and choose it again.|Видео не открылось. Снимите в формате MP4 и выберите снова.
3D model. Barmaqla və ya oxlarla çevirin|3D model. Turn it with a finger or the arrow keys|3D-модель. Поворачивайте пальцем или стрелками
Zərgərlik proqramından (Rhino, Matrix, ZBrush) STL faylını seçin. Müştəri məhsulu barmaqla çevirəcək.|Choose the STL file from your jewellery software (Rhino, Matrix, ZBrush). Customers can turn the piece with a finger.|Выберите STL-файл из ювелирной программы (Rhino, Matrix, ZBrush). Клиент сможет поворачивать изделие пальцем.
Metal hissə (STL)|Metal part (STL)|Металл (STL)
Daşlar (STL)|Stones (STL)|Камни (STL)
Modeli sil|Delete model|Удалить модель
Metalın rəngi|Metal colour|Цвет металла
Daşın rəngi|Stone colour|Цвет камня
Sarı qızıl|Yellow gold|Жёлтое золото
Ağ qızıl|White gold|Белое золото
Çəhrayı qızıl|Rose gold|Розовое золото
Model saytda sadələşdirilmiş halda saxlanılır, amma bacaran adam onu saytdan götürə bilər. Gizli saxlamaq istədiyiniz dizaynın modelini yükləməyin.|The site keeps a simplified model, but a skilled person could still copy it. Don't upload designs you want to keep private.|На сайте хранится упрощённая модель, но умелый человек сможет её скопировать. Не загружайте дизайн, который хотите сохранить в тайне.
STL faylı 160 MB-dan böyükdür. Proqramdan daha yüngül variant çıxarın.|The STL file is larger than 160 MB. Export a lighter version.|STL-файл больше 160 МБ. Сохраните более лёгкий вариант.
İndi metal hissənin STL faylını seçin.|Now choose the STL file of the metal part.|Теперь выберите STL-файл металлической части.
Model hazırlanır, bir az gözləyin…|Preparing the model, one moment…|Готовим модель, подождите…
Bu fayl oxunmadı. STL formatında yadda saxlayıb yenidən seçin.|This file could not be read. Save it as STL and choose it again.|Файл не прочитан. Сохраните его в формате STL и выберите снова.
Instagramdan 4 iş hazırdır: üzük, qol düymələri, səhəng və lələk kulonu. Əlavə edəndən sonra qiyməti, materialı və ölçünü yazın.|4 pieces from Instagram are ready: a ring, cufflinks, a pitcher and a feather pendant. After adding them, fill in price, material and size.|Готовы 4 работы из Instagram: кольцо, запонки, кулоны «Кувшин» и «Перо». После добавления укажите цену, материал и размер.
4 məhsulu əlavə et|Add the 4 products|Добавить 4 изделия
Məhsullar əlavə olundu|Products added|Изделия добавлены
Fonu sil|Remove background|Удалить фон
Əsas et|Make main|Сделать главной
Hələ şəkil yoxdur.|No pictures yet.|Фотографий пока нет.
Ən azı bir şəkil əlavə edin.|Add at least one picture.|Добавьте хотя бы одно фото.
Dəyişiklik yadda saxlanıldı|Changes saved|Изменения сохранены
Məhsul əlavə olundu|Product added|Изделие добавлено
Məhsul silindi|Product deleted|Изделие удалено
Fon silindi, şəkil PNG oldu|Background removed, saved as PNG|Фон удалён, сохранено как PNG
Bu köhnə şəkil oxunmadı. Onu yenidən qalereyadan əlavə edib fonunu silin.|This old picture could not be read. Add it again from the gallery, then remove its background.|Старое фото не удалось открыть. Добавьте его заново из галереи и удалите фон.
Düz, bir rəngli fonda çəkin. Gümüş və ağ qızıl üçün rəngli kağız (mavi, qırmızı) daha təmiz nəticə verir.|Shoot on a plain, single-colour background. For silver and white gold, coloured paper (blue, red) gives a cleaner result.|Снимайте на ровном одноцветном фоне. Для серебра и белого золота лучше подходит цветная бумага (синяя, красная).
Şəkil, fon silinmiş halda|Picture with the background removed|Фото без фона
Alət|Tool|Инструмент
Sahəyə toxunub sil|Tap an area to remove|Удалить область касанием
Fırça ilə sil|Erase with brush|Стереть кистью
Geri qaytar|Bring back|Вернуть
Fon həssaslığı|Background sensitivity|Чувствительность к фону
Fırça ölçüsü|Brush size|Размер кисти
Geri al|Undo|Отменить шаг
Sıfırla|Reset|Сбросить
PNG kimi saxla|Save as PNG|Сохранить как PNG
Sınaq rejimi.|Trial mode.|Пробный режим.
Məhsullar nümunədir, yazdıqlarınız yalnız bu brauzerdə qalır.|The products are samples, and what you enter stays in this browser.|Изделия показаны для примера, введённые данные остаются в этом браузере.
Usta|Jeweller|Мастер
Sınaqda etdiyiniz bütün dəyişikliklər silinsin?|Delete everything you changed in the trial?|Удалить все изменения пробного режима?
Sayt açılır…|Opening…|Открываем…
Şəffaf, yumru|Clear, round|Прозрачный, круглый
Qranat, oval|Garnet, oval|Гранат, овал
Tünd göy, oval|Dark blue, oval|Тёмно-синий, овал
26 kiçik daş|26 small stones|26 мелких камней
Sapfir, oval|Sapphire, oval|Сапфир, овал
Beş mirvari|Five pearls|Пять жемчужин`.trim().split('\n').map(l => l.split('|'));

const MON = ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'İyun', 'İyul', 'Avqust', 'Sentyabr', 'Oktyabr', 'Noyabr', 'Dekabr'];
const MO = { en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], ru: ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'] };
const mre = MON.join('|'), G = { Sarı: ['Yellow', 'Жёлтое'], Ağ: ['White', 'Белое'], Çəhrayı: ['Rose', 'Розовое'] };
// İçində ad, rəqəm və tarix olan mətnlər: [qayda, en, ru]. T iç hissəni tərcümə edir.
const P = [
  [new RegExp(`^(\\d+ )?(${mre}) (\\d{4})$`), (a, d, m, y) => `${d || ''}${MO.en[MON.indexOf(m)]} ${y}`, (a, d, m, y) => `${d || ''}${MO.ru[MON.indexOf(m)]} ${y}`],
  [/^(Sarı|Ağ|Çəhrayı) qızıl, (\d+) əyar$/, (a, k, n) => `${G[k][0]} gold, ${n} fineness`, (a, k, n) => `${G[k][1]} золото, ${n} проба`],
  [/^Bir dəfəlik hazırlıq: (\d+)%$/, 'One-time setup: $1%', 'Разовая подготовка: $1%'], [/^Video hazırlanır: (\d+)%$/, 'Preparing the video: $1%', 'Готовим видео: $1%'],
  [/^Hazırdır: (.+)$/, 'Ready: $1', 'Готово: $1'],
  [/^Gümüş, (\d+) əyar$/, 'Silver, $1 fineness', 'Серебро, $1 проба'],
  [/^(Cütü )?([\d,.]+) q$/, (a, c, n) => `${n} g${c ? ' the pair' : ''}`, (a, c, n) => `${n} г${c ? ' за пару' : ''}`],
  [/^([\d,. –-]+) (mm|sm)$/, (a, n, u) => `${n} ${u === 'mm' ? 'mm' : 'cm'}`, (a, n, u) => `${n} ${u === 'mm' ? 'мм' : 'см'}`],
  [/^(Zəncir|Uzunluq|Diametr|Daxili diametr) ([\d,. –-]+) (mm|sm)$/, (a, w, n, u) => `${{ Zəncir: 'Chain', Uzunluq: 'Length', Diametr: 'Diameter', 'Daxili diametr': 'Inner diameter' }[w]} ${n} ${u === 'mm' ? 'mm' : 'cm'}`, (a, w, n, u) => `${{ Zəncir: 'Цепочка', Uzunluq: 'Длина', Diametr: 'Диаметр', 'Daxili diametr': 'Внутренний диаметр' }[w]} ${n} ${u === 'mm' ? 'мм' : 'см'}`],
  [/^Telefon:$/, 'Phone:', 'Телефон:'], [/^E-poçt:$/, 'Email:', 'Эл. почта:'], [/^Ünvan: (.+)$/s, 'Address: $1', 'Адрес: $1'],
  [/^Bəyən: (.+)$/, 'Add to favourites: $1', 'В избранное: $1'], [/^(.+): ətraflı bax$/, '$1: view details', '$1: подробнее'],
  [/^(\+?\d+) nömrəsinə SMS göndərildi\.$/, 'We sent an SMS to $1.', 'SMS отправлено на $1.'],
  [/^İmzalanıb: ([\d.]+)( \(köhnə variant\))?$/, (a, d, o) => `Signed: ${d}${o ? ' (old version)' : ''}`, (a, d, o) => `Подписан: ${d}${o ? ' (старая версия)' : ''}`],
  [/^(\d+) sifariş, (\d+) bəyənmə$/, 'Orders: $1, favourites: $2', 'Заказов: $1, в избранном: $2'],
  [/^(.+), (\d+)% yükləndi$/, '$1, $2% uploaded', '$1, загружено $2%'], [/^Fayl (.+)-dan böyükdür$/, 'The file is larger than $1', 'Файл больше $1'],
  [/^(.+) açılmadı\. JPG və ya PNG seçin\.$/, 'Could not open $1. Choose a JPG or PNG.', 'Не удалось открыть $1. Выберите JPG или PNG.'],
  [/^"(.+)" həmişəlik silinsin\?$/, 'Delete "$1" for good?', 'Удалить «$1» навсегда?'], [/^Şəkil (\d+)$/, 'Picture $1', 'Фото $1'],
  [/^Bu məhsulun (.+) tərəfindən hazırlandığını rəsmi olaraq təsdiq edirik\.$/, 'We officially confirm that this piece was made by $1.', 'Официально подтверждаем, что это изделие изготовлено $1.'],
  [/^Müştəri: (.+)$/, 'Customer: $1', 'Клиент: $1'],
  [/^Məhsul (\d+)$/, 'Piece $1', 'Изделие $1'],
  [/^Sifariş verdim: (.+?)(?:, ölçü (.+?))?, say (\d+)\.(\n[\s\S]*)?$/, (a, w, s, n, r) => `New order: ${w}${s ? ', size ' + s : ''}, quantity ${n}.${r || ''}`, (a, w, s, n, r) => `Новый заказ: ${w}${s ? ', размер ' + s : ''}, количество ${n}.${r || ''}`],
  [/^(.+): (.+?)(?:, təhvil tarixi ([\d.]+))?\. Razısınızsa, "Sifarişlər" bölməsində təsdiqləyin\.$/, (a, w, p, d) => `${w}: ${p}${d ? ', delivery date ' + d : ''}. If you agree, confirm it under "Orders".`, (a, w, p, d) => `${w}: ${p}${d ? ', срок ' + d : ''}. Если согласны, подтвердите в разделе «Заказы».`],
  [/^Razıyam: (.+?)(?:, təhvil ([\d.]+))?\.$/, (a, w, d) => `I agree: ${w}${d ? ', delivery ' + d : ''}.`, (a, w, d) => `Согласен: ${w}${d ? ', срок ' + d : ''}.`],
  [/^Məhsulunuzun sertifikatı hazırdır: (.+)\. "Sifarişlər" bölməsində açıb çap edə bilərsiniz\.$/, 'The certificate for your piece is ready: $1. You can open and print it under "Orders".', 'Сертификат на ваше изделие готов: $1. Его можно открыть и распечатать в разделе «Заказы».'],
];
const FLAGS = { Gizli: ['Hidden', 'Скрыто'], Portfolioda: ['In portfolio', 'В портфолио'], Kataloqda: ['In catalogue', 'В каталоге'] };

export const LANGS = { az: 'AZ', en: 'EN', ru: 'RU' };
let lang = 'az'; try { lang = localStorage.getItem('ziba-dil') || 'az'; } catch {}
if (!LANGS[lang]) lang = 'az';
document.documentElement.lang = lang;
const map = Object.fromEntries(D.map(([a, e, r]) => [a, { en: e, ru: r }]));
export const getLang = () => lang;
export function setLang(l) { if (!LANGS[l]) return; lang = l; document.documentElement.lang = l; try { localStorage.setItem('ziba-dil', l); } catch {} }
export function tr(s) {
  if (lang === 'az' || !s) return s;
  const t = s.trim(); if (!t) return s;
  let o = map[t]?.[lang];
  if (!o) for (const [re, en, ru] of P) if (re.test(t)) { o = t.replace(re, lang === 'en' ? en : ru); break; }
  if (!o && /^(Gizli|Portfolioda|Kataloqda|\d+ bəyənmə)(, |$)/.test(t)) o = t.split(', ').map(x => FLAGS[x]?.[lang === 'en' ? 0 : 1] || x.replace(/^(\d+) bəyənmə$/, lang === 'en' ? '$1 likes' : 'в избранном: $1')).join(', ');
  return o ? s.replace(t, () => o) : s;
}
const ATTR = ['placeholder', 'aria-label', 'title', 'alt'], SKIP = '[data-raw],textarea,script,style';
function walk(n) {
  if (n.nodeType === 3) { if (!n.parentElement?.closest(SKIP)) { const v = tr(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; } return; }
  if (n.nodeType !== 1 || n.closest('[data-raw]')) return;
  for (const e of [n, ...n.querySelectorAll('[placeholder],[aria-label],[title],[alt]')]) for (const a of ATTR) { const v = e.getAttribute(a); if (v) { const x = tr(v); if (x !== v) e.setAttribute(a, x); } }
  const w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT); while (w.nextNode()) walk(w.currentNode);
}
new MutationObserver(l => { if (lang !== 'az') for (const m of l) m.addedNodes.forEach(walk); }).observe(document.body, { childList: true, subtree: true });
if (lang !== 'az') walk(document.body);
