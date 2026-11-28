/**
 * Typed mock data for the Wedding Invitation Platform — Frontend MVP.
 *
 * All content is fictional and used exclusively for development and
 * demonstration purposes. No real personal information is included.
 *
 * Replace this module with an API call when the backend phase is approved.
 */

import type { InvitationData } from '../types/invitation';

export const mockInvitation: InvitationData = {
  id: 'mock-invitation-001',

  couple: {
    person1: {
      name: 'Minh Anh',
      bio: 'Yêu âm nhạc, cà phê buổi sáng và những cuốn sách hay.',
      photoUrl: undefined,
    },
    person2: {
      name: 'Tuấn Khải',
      bio: 'Đam mê nhiếp ảnh, leo núi và khám phá những vùng đất mới.',
      photoUrl: undefined,
    },
    story:
      'Chúng mình gặp nhau vào một buổi chiều mùa thu, trong một quán cà phê nhỏ ở góc phố Hà Nội. Từ một cuốn sách chung, chúng mình đã tìm thấy nhau.',
  },

  weddingDate: '2025-12-20',

  invitationMessage:
    'Với niềm vui và hạnh phúc tràn đầy, chúng mình trân trọng kính mời bạn đến chung vui trong ngày trọng đại nhất cuộc đời.',

  events: [
    {
      id: 'event-ceremony',
      title: 'Lễ Thành Hôn',
      type: 'ceremony',
      dateTime: '2025-12-20T10:00:00',
      durationMinutes: 60,
      venue: {
        name: 'Nhà Thờ Lớn Hà Nội',
        address: '40 Nhà Thờ, Hàng Trống, Hoàn Kiếm',
        city: 'Hà Nội',
        country: 'Việt Nam',
        mapUrl: 'https://maps.google.com/?q=Nha+Tho+Lon+Ha+Noi',
        directions: 'Đi bộ 5 phút từ Hồ Hoàn Kiếm về phía Bắc.',
      },
      notes: 'Lễ bắt đầu đúng giờ. Vui lòng đến trước 15 phút.',
    },
    {
      id: 'event-reception',
      title: 'Tiệc Cưới',
      type: 'reception',
      dateTime: '2025-12-20T18:00:00',
      durationMinutes: 180,
      venue: {
        name: 'The Grand Ballroom',
        address: '1 Đường Láng Hạ, Đống Đa',
        city: 'Hà Nội',
        country: 'Việt Nam',
        mapUrl: 'https://maps.google.com/?q=The+Grand+Ballroom+Ha+Noi',
      },
      notes: 'Dress code: Smart Casual. Valet parking có sẵn.',
    },
  ],

  heroImageUrl: undefined,

  gallery: [
    {
      id: 'photo-001',
      url: '/images/couple-portrait-1.jpg',
      alt: 'Minh Anh và Tuấn Khải tại Hồ Hoàn Kiếm',
      caption: 'Hà Nội, tháng 10 năm 2024',
    },
    {
      id: 'photo-002',
      url: '/images/couple-portrait-2.jpg',
      alt: 'Minh Anh và Tuấn Khải trên đỉnh Fansipan',
      caption: 'Sa Pa, tháng 1 năm 2024',
    },
    {
      id: 'photo-003',
      url: '/images/couple-portrait-3.jpg',
      alt: 'Minh Anh và Tuấn Khải tại Hội An',
      caption: 'Hội An, tháng 4 năm 2024',
    },
  ],

  rsvpEnabled: false,
  rsvpDeadline: '2025-12-10',
};
