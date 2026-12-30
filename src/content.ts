export type Lang = 'en' | 'vi'

/** Thay các giá trị này trước khi đưa web lên production. */
export const CONFIG = {
  appName: 'GCamera',
  contactEmail: 'cindypittman597304@gmail.com',
  contactPhone: '+84385514788',
  lastUpdated: '2026-12-31',
}

export interface Section {
  id: string
  title: string
  /** Đoạn văn. */
  paragraphs?: string[]
  /** Danh sách gạch đầu dòng: [in đậm, mô tả]. */
  items?: [string, string][]
}

export interface Content {
  tagline: string
  title: string
  updatedLabel: string
  summaryTitle: string
  summary: string[]
  tocTitle: string
  sections: Section[]
  contactLabel: string
  langLabel: string
  topLabel: string
  navPrivacy: string
  navTerms: string
  skip: string
  footer: string
}

const en: Content = {
  tagline: 'Photos and videos stamped with where and when you took them',
  title: 'Privacy Policy',
  updatedLabel: 'Last updated',
  summaryTitle: 'In short',
  summary: [
    'No account or sign-in. We do not collect your name, email or phone number.',
    'Your photos and videos stay on your device, in your Photos library.',
    'Your GPS location is used only to print the address, coordinates, map and weather on your pictures.',
    'From version 2.0.2 the free version shows ads; Premium does not. We do not sell your photos, videos or GPS location. We collect some usage information to improve the app; it does not include your photos, videos or GPS location. Premium is an optional subscription paid through Apple; we never see your card or Apple Account.',
  ],
  tocTitle: 'Contents',
  contactLabel: 'Contact',
  langLabel: 'Language',
  topLabel: 'Back to top',
  navPrivacy: 'Privacy',
  navTerms: 'Terms',
  skip: 'Skip to content',
  footer: 'All rights reserved.',
  sections: [
    {
      id: 'intro',
      title: 'Introduction',
      paragraphs: [
        'GCamera ("the app", "we") is an iPhone app that adds a stamp to your photos and videos: address, coordinates, date and time, a map and weather. This policy explains what information the app handles, why, and the choices you have.',
        'By using the app you agree to this policy. If you do not agree, please do not use the app.',
      ],
    },
    {
      id: 'data',
      title: 'Information the app handles',
      items: [
        [
          'Location',
          'With your permission, the app reads your precise location while it is open to build the stamp (address, coordinates, altitude, compass heading, map). You can also pick a place on the map instead; that place is saved on your device only.',
        ],
        [
          'Camera and microphone',
          'The camera takes your photos and videos. The microphone records sound only when you record a video. Nothing is streamed or uploaded.',
        ],
        [
          'Photos',
          'The app saves your stamped photos and videos to Photos, in a "GPS Camera" album. If you choose to add a stamp to an existing picture, the app reads only the pictures you select.',
        ],
        [
          'Settings and preferences',
          'Your choices (such as the selected template, units and manual location) are kept on your device.',
        ],
        [
          'Purchases',
          'If you subscribe to GCamera Premium, the app reads your subscription status (plan, renewal or expiry date) from the App Store on your device to unlock Premium features. In versions before 2.0.2, a small marker in the iOS Keychain on your device records whether you have used your one free save. The plan and price are also recorded to help us improve the app. We never receive your card details.',
        ],
        [
          'Usage data',
          'To improve the app, we collect: installation and device identifiers, how you use app features, app installs and opens, device model, system version, language, IP address and the approximate location derived from it, diagnostic data and subscription purchases. From version 2.0.2, this also includes which ads are shown and tapped and, if you allow it in the iOS tracking prompt, your advertising identifier. We do not collect your photos, videos, stamps or GPS coordinates.',
        ],
      ],
    },
    {
      id: 'not-collected',
      title: 'What we do not collect',
      paragraphs: [
        'We do not run servers that receive your photos, videos or location history. We do not ask for your name, email or phone number, and we never receive your payment details. We do not link usage data to your name, email or phone number.',
      ],
    },
    {
      id: 'ads',
      title: 'Ads and tracking',
      paragraphs: [
        'From version 2.0.2, the free version shows ads from advertising partners. The app asks for your permission before using the advertising identifier to learn how people find GCamera and to make ads more relevant. If you decline, you still see ads, but they are not based on your activity in other apps. Your GPS coordinates, photos and videos are not used for ads.',
        'In the EEA, the UK and Switzerland, the app asks for your consent before showing ads; you can change it in Settings > Ad privacy choices.',
      ],
    },
    {
      id: 'use',
      title: 'How we use information',
      items: [
        ['Create the stamp', 'Location, time and weather are drawn onto your photo or video.'],
        ['Provide features', 'Saving to Photos, templates, manual location and your preferences.'],
        ['Unlock Premium', 'Check your subscription status with the App Store to turn Premium features on or off.'],
        ['Show ads', 'In the free version, show ads, limit how often they appear and measure how they perform.'],
        ['Improve the app', 'Understand which features are used, find problems, adjust app settings and learn which ads help people find GCamera.'],
      ],
    },
    {
      id: 'third-parties',
      title: 'Third-party services',
      paragraphs: [
        'To work, the app contacts the services below. Each handles data under its own policy.',
      ],
      items: [
        [
          'Apple (Maps, location and geocoding)',
          'To turn coordinates into an address and show a map, the app uses Apple frameworks. Apple may process the coordinates for this purpose.',
        ],
        [
          'Apple (App Store purchases)',
          'Subscriptions are bought, renewed, cancelled and refunded through your Apple Account. Apple processes the payment under its own privacy policy and shares only the purchase status with the app.',
        ],
        [
          'Open-Meteo (weather)',
          'To show the weather on your stamp, the app sends your coordinates (accurate to about 11 meters) to Open-Meteo.com and receives the current temperature, conditions, humidity and wind. No name or identifier is sent, but Open-Meteo can see your IP address. Open-Meteo states that its server logs, which may contain coordinates, are deleted after 90 days. Weather data by Open-Meteo.com.',
        ],
        [
          'Partners that help us improve the app',
          'The usage information described above is sent to and processed by analytics, ad measurement and advertising partners under their own policies. The app may also contact partner servers to download settings, which reveals your IP address.',
        ],
        [
          'Network check',
          'The app may make a simple request to apple.com to check that your device clock is correct. No personal data is included.',
        ],
      ],
    },
    {
      id: 'sharing',
      title: 'Sharing your pictures',
      paragraphs: [
        'A stamp can show where you were and when. When you share a stamped picture through the share sheet, Messages, social networks or any other app, anyone who receives it can see that information. Please think before you share, and use the manual location or a template without an address if you want more privacy. Photo files may also carry standard location metadata (EXIF) added by the system.',
      ],
    },
    {
      id: 'storage',
      title: 'Storage and retention',
      paragraphs: [
        'Your pictures and settings are stored on your device. We keep no copy. They stay until you delete them or delete the app. Usage data is kept for the period set in our accounts or by our partners. Photos you saved to your Photos library are managed by iOS and, if you use iCloud Photos, by Apple under your iCloud settings.',
      ],
    },
    {
      id: 'choices',
      title: 'Your choices and rights',
      items: [
        [
          'Permissions',
          'You can allow or withdraw access to Location, Camera, Microphone and Photos at any time in iOS Settings > GCamera. Some features will not work without them.',
        ],
        [
          'Manual location',
          'In the Menu you can use a place you choose on the map, or return to your current location.',
        ],
        [
          'Subscription',
          'Manage or cancel GCamera Premium at any time in iOS Settings > your name > Subscriptions. Deleting the app does not cancel a subscription.',
        ],
        [
          'Tracking',
          'You can change your choice at any time in iOS Settings > Privacy & Security > Tracking. The app works the same whichever you choose.',
        ],
        [
          'Delete data',
          'Delete pictures from Photos, or delete the app to remove all data it stores on your device.',
        ],
        [
          'Your rights',
          'We do not hold your name, contact details, photos or location history, and we do not link usage data to your name or contact details. If your local law (such as GDPR or CCPA) gives you rights, contact us and we will help.',
        ],
      ],
    },
    {
      id: 'children',
      title: 'Children',
      paragraphs: [
        'The app is not directed to children under 13 (or the age required in your country), and we do not knowingly collect personal information from them.',
      ],
    },
    {
      id: 'security',
      title: 'Security',
      paragraphs: [
        'Your photos, videos and settings stay on your device and are protected by iOS security features. Network requests use encrypted connections (HTTPS). No method is perfectly secure, but we limit what the app handles to what is needed.',
      ],
    },
    {
      id: 'changes',
      title: 'Changes to this policy',
      paragraphs: [
        'We may update this policy, for example when we add a feature. The date at the top shows the latest version. Significant changes will be noted in the app or on this page.',
      ],
    },
    {
      id: 'contact',
      title: 'Contact us',
      paragraphs: ['If you have questions about this policy or your data, email or call us:'],
    },
  ],
}

const vi: Content = {
  tagline: 'Ảnh và video có đóng dấu nơi chốn và thời gian bạn chụp',
  title: 'Chính sách quyền riêng tư',
  updatedLabel: 'Cập nhật lần cuối',
  summaryTitle: 'Tóm tắt',
  summary: [
    'Không cần tài khoản hay đăng nhập. Chúng tôi không thu thập tên, email hay số điện thoại.',
    'Ảnh và video của bạn nằm trên máy, trong thư viện Ảnh.',
    'Vị trí GPS chỉ dùng để in địa chỉ, tọa độ, bản đồ và thời tiết lên ảnh.',
    'Từ phiên bản 2.0.2, bản miễn phí có quảng cáo, Premium thì không. Chúng tôi không bán ảnh, video hay vị trí GPS của bạn. Chúng tôi thu thập một số thông tin sử dụng để cải thiện ứng dụng, không gồm ảnh, video hay vị trí GPS của bạn. Premium là gói thuê bao tuỳ chọn, thanh toán qua Apple; chúng tôi không thấy thẻ hay Tài khoản Apple của bạn.',
  ],
  tocTitle: 'Mục lục',
  contactLabel: 'Liên hệ',
  langLabel: 'Ngôn ngữ',
  topLabel: 'Lên đầu trang',
  navPrivacy: 'Quyền riêng tư',
  navTerms: 'Điều khoản',
  skip: 'Chuyển đến nội dung',
  footer: 'Bảo lưu mọi quyền.',
  sections: [
    {
      id: 'intro',
      title: 'Giới thiệu',
      paragraphs: [
        'GCamera ("ứng dụng", "chúng tôi") là ứng dụng iPhone thêm tem lên ảnh và video của bạn: địa chỉ, tọa độ, ngày giờ, bản đồ và thời tiết. Chính sách này giải thích ứng dụng xử lý thông tin nào, vì sao, và bạn có những lựa chọn gì.',
        'Khi dùng ứng dụng, bạn đồng ý với chính sách này. Nếu không đồng ý, vui lòng không dùng ứng dụng.',
      ],
    },
    {
      id: 'data',
      title: 'Thông tin ứng dụng xử lý',
      items: [
        [
          'Vị trí',
          'Khi bạn cho phép, ứng dụng đọc vị trí chính xác trong lúc đang mở để tạo tem (địa chỉ, tọa độ, độ cao, hướng la bàn, bản đồ). Bạn cũng có thể chọn một địa điểm trên bản đồ thay cho vị trí hiện tại; địa điểm này chỉ lưu trên máy của bạn.',
        ],
        [
          'Camera và micro',
          'Camera dùng để chụp ảnh và quay video. Micro chỉ ghi âm khi bạn quay video. Không có gì được truyền hay tải lên máy chủ.',
        ],
        [
          'Ảnh',
          'Ứng dụng lưu ảnh và video đã đóng tem vào thư viện Ảnh, trong album "GPS Camera". Nếu bạn chọn thêm tem vào ảnh có sẵn, ứng dụng chỉ đọc những ảnh bạn chọn.',
        ],
        [
          'Cài đặt và tùy chọn',
          'Lựa chọn của bạn (như mẫu tem, đơn vị và vị trí thủ công) được lưu trên máy.',
        ],
        [
          'Giao dịch mua',
          'Nếu bạn đăng ký GCamera Premium, ứng dụng đọc trạng thái gói (loại gói, ngày gia hạn hoặc hết hạn) từ App Store ngay trên máy để mở khoá tính năng Premium. Ở các phiên bản trước 2.0.2, một dấu nhỏ trong Keychain của iOS trên máy ghi lại việc bạn đã dùng lượt lưu miễn phí hay chưa. Loại gói và giá cũng được ghi nhận để cải thiện ứng dụng. Chúng tôi không bao giờ nhận thông tin thẻ của bạn.',
        ],
        [
          'Dữ liệu sử dụng',
          'Để cải thiện ứng dụng, chúng tôi thu thập: mã lượt cài và mã thiết bị, cách bạn dùng các tính năng, lượt cài và mở ứng dụng, loại máy, phiên bản hệ điều hành, ngôn ngữ, địa chỉ IP và vị trí gần đúng suy từ đó, dữ liệu chẩn đoán và giao dịch mua gói. Từ phiên bản 2.0.2, còn có quảng cáo nào được hiện và được bấm, và mã quảng cáo nếu bạn cho phép trong hộp hỏi quyền theo dõi của iOS. Chúng tôi không thu thập ảnh, video, tem hay tọa độ GPS của bạn.',
        ],
      ],
    },
    {
      id: 'not-collected',
      title: 'Những gì chúng tôi không thu thập',
      paragraphs: [
        'Chúng tôi không vận hành máy chủ nhận ảnh, video hay lịch sử vị trí của bạn. Chúng tôi không hỏi tên, email hay số điện thoại, và không bao giờ nhận thông tin thanh toán của bạn. Chúng tôi không gắn dữ liệu sử dụng với tên, email hay số điện thoại của bạn.',
      ],
    },
    {
      id: 'ads',
      title: 'Quảng cáo và theo dõi',
      paragraphs: [
        'Từ phiên bản 2.0.2, bản miễn phí hiện quảng cáo của đối tác quảng cáo. Ứng dụng xin phép bạn trước khi dùng mã quảng cáo để biết mọi người tìm thấy GCamera từ đâu và để quảng cáo phù hợp hơn với bạn. Bạn từ chối thì vẫn có quảng cáo nhưng không dựa trên hoạt động của bạn ở ứng dụng khác. Tọa độ GPS, ảnh và video không được dùng cho quảng cáo.',
        'Ở châu Âu, Anh và Thuỵ Sĩ, ứng dụng hỏi ý bạn trước khi hiện quảng cáo; đổi lại tại Cài đặt > Quyền riêng tư về quảng cáo.',
      ],
    },
    {
      id: 'use',
      title: 'Cách chúng tôi dùng thông tin',
      items: [
        ['Tạo tem', 'Vị trí, thời gian và thời tiết được vẽ lên ảnh hoặc video của bạn.'],
        ['Cung cấp tính năng', 'Lưu vào Ảnh, mẫu tem, vị trí thủ công và tùy chọn của bạn.'],
        ['Mở khoá Premium', 'Kiểm tra trạng thái gói với App Store để bật hoặc tắt tính năng Premium.'],
        ['Hiện quảng cáo', 'Trong bản miễn phí: hiện quảng cáo, giới hạn số lần hiện và đo hiệu quả.'],
        ['Cải thiện ứng dụng', 'Biết tính năng nào được dùng, tìm lỗi, điều chỉnh cấu hình và biết quảng cáo nào giúp mọi người tìm thấy GCamera.'],
      ],
    },
    {
      id: 'third-parties',
      title: 'Dịch vụ của bên thứ ba',
      paragraphs: [
        'Để hoạt động, ứng dụng kết nối tới các dịch vụ dưới đây. Mỗi bên xử lý dữ liệu theo chính sách riêng của họ.',
      ],
      items: [
        [
          'Apple (Bản đồ, vị trí và chuyển tọa độ thành địa chỉ)',
          'Để đổi tọa độ thành địa chỉ và hiển thị bản đồ, ứng dụng dùng các framework của Apple. Apple có thể xử lý tọa độ cho mục đích này.',
        ],
        [
          'Apple (giao dịch App Store)',
          'Gói thuê bao được mua, gia hạn, huỷ và hoàn tiền qua Tài khoản Apple của bạn. Apple xử lý thanh toán theo chính sách quyền riêng tư của Apple và chỉ cho ứng dụng biết trạng thái giao dịch.',
        ],
        [
          'Open-Meteo (thời tiết)',
          'Để hiện thời tiết trên tem, ứng dụng gửi tọa độ của bạn (chính xác khoảng 11 mét) tới Open-Meteo.com và nhận về nhiệt độ, tình trạng, độ ẩm và gió hiện tại. Ứng dụng không gửi tên hay mã định danh nào, nhưng Open-Meteo thấy được địa chỉ IP của bạn. Theo Open-Meteo, nhật ký máy chủ của họ có thể chứa tọa độ và được xoá sau 90 ngày. Weather data by Open-Meteo.com.',
        ],
        [
          'Đối tác hỗ trợ cải thiện ứng dụng',
          'Thông tin sử dụng nêu ở trên được gửi tới và xử lý bởi các đối tác phân tích, đo lường quảng cáo và hiển thị quảng cáo, theo chính sách của họ. Ứng dụng cũng có thể kết nối tới máy chủ của đối tác để tải cấu hình, khi đó máy chủ thấy địa chỉ IP của bạn.',
        ],
        [
          'Kiểm tra mạng',
          'Ứng dụng có thể gửi một yêu cầu đơn giản tới apple.com để kiểm tra đồng hồ máy có đúng không. Yêu cầu này không chứa dữ liệu cá nhân.',
        ],
      ],
    },
    {
      id: 'sharing',
      title: 'Chia sẻ ảnh của bạn',
      paragraphs: [
        'Tem có thể cho biết bạn đã ở đâu và khi nào. Khi chia sẻ ảnh có tem qua bảng chia sẻ, Tin nhắn, mạng xã hội hay ứng dụng khác, ai nhận được ảnh đều xem được thông tin đó. Hãy cân nhắc trước khi chia sẻ, và dùng vị trí thủ công hoặc mẫu tem không có địa chỉ nếu muốn riêng tư hơn. File ảnh cũng có thể mang siêu dữ liệu vị trí chuẩn (EXIF) do hệ thống thêm vào.',
      ],
    },
    {
      id: 'storage',
      title: 'Lưu trữ và thời gian giữ',
      paragraphs: [
        'Ảnh và cài đặt được lưu trên máy của bạn. Chúng tôi không giữ bản sao nào. Dữ liệu tồn tại cho đến khi bạn xóa chúng hoặc xóa ứng dụng. Dữ liệu sử dụng được giữ theo thời hạn đặt trong tài khoản của chúng tôi hoặc theo thời hạn của đối tác. Ảnh đã lưu vào thư viện Ảnh do iOS quản lý và, nếu bạn dùng Ảnh iCloud, do Apple quản lý theo cài đặt iCloud của bạn.',
      ],
    },
    {
      id: 'choices',
      title: 'Lựa chọn và quyền của bạn',
      items: [
        [
          'Quyền truy cập',
          'Bạn có thể cho phép hoặc thu hồi quyền Vị trí, Camera, Micro và Ảnh bất cứ lúc nào tại Cài đặt iOS > GCamera. Một số tính năng sẽ không hoạt động nếu thiếu quyền.',
        ],
        [
          'Vị trí thủ công',
          'Trong Menu, bạn có thể dùng địa điểm chọn trên bản đồ, hoặc quay lại vị trí hiện tại.',
        ],
        [
          'Gói thuê bao',
          'Quản lý hoặc huỷ GCamera Premium bất cứ lúc nào tại Cài đặt iOS > tên của bạn > Đăng ký. Xoá ứng dụng không huỷ gói thuê bao.',
        ],
        [
          'Quyền theo dõi',
          'Bạn có thể đổi lựa chọn bất cứ lúc nào tại Cài đặt iOS > Quyền riêng tư & Bảo mật > Theo dõi. Ứng dụng hoạt động như nhau dù bạn chọn gì.',
        ],
        [
          'Xóa dữ liệu',
          'Xóa ảnh khỏi thư viện Ảnh, hoặc xóa ứng dụng để loại bỏ mọi dữ liệu ứng dụng lưu trên máy.',
        ],
        [
          'Quyền của bạn',
          'Chúng tôi không giữ tên, thông tin liên hệ, ảnh hay lịch sử vị trí của bạn, và chúng tôi không gắn dữ liệu sử dụng với tên hay thông tin liên hệ của bạn. Nếu luật nơi bạn ở (như GDPR hoặc CCPA) cho bạn quyền, hãy liên hệ và chúng tôi sẽ hỗ trợ.',
        ],
      ],
    },
    {
      id: 'children',
      title: 'Trẻ em',
      paragraphs: [
        'Ứng dụng không dành cho trẻ dưới 13 tuổi (hoặc độ tuổi theo quy định tại nước bạn), và chúng tôi không cố ý thu thập thông tin cá nhân của các em.',
      ],
    },
    {
      id: 'security',
      title: 'Bảo mật',
      paragraphs: [
        'Ảnh, video và cài đặt nằm trên máy và được bảo vệ bởi các tính năng bảo mật của iOS. Các yêu cầu mạng dùng kết nối mã hóa (HTTPS). Không phương pháp nào an toàn tuyệt đối, nhưng chúng tôi giới hạn dữ liệu ứng dụng xử lý ở mức cần thiết.',
      ],
    },
    {
      id: 'changes',
      title: 'Thay đổi chính sách',
      paragraphs: [
        'Chúng tôi có thể cập nhật chính sách này, ví dụ khi thêm tính năng. Ngày ở đầu trang cho biết phiên bản mới nhất. Thay đổi quan trọng sẽ được thông báo trong ứng dụng hoặc trên trang này.',
      ],
    },
    {
      id: 'contact',
      title: 'Liên hệ',
      paragraphs: ['Nếu có câu hỏi về chính sách này hoặc dữ liệu của bạn, hãy gửi email hoặc gọi:'],
    },
  ],
}

export const CONTENT: Record<Lang, Content> = { en, vi }
