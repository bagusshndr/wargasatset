import { DetailPage } from '../../shared/pages/DetailPage';
import { ResourcePage } from '../../shared/pages/ResourcePage';

export function AnnouncementListPage() {
  return (
    <ResourcePage
      title="Pengumuman"
      description="Publikasikan pengumuman RT, RW, dan kelurahan agar warga tidak tertinggal informasi."
      endpoint="/announcements"
      columns={['title', 'targetLevel', 'publishedAt', 'createdByName']}
      fields={[
        { name: 'title', label: 'Judul' },
        { name: 'content', label: 'Isi pengumuman', type: 'textarea' },
        { name: 'targetLevel', label: 'Target', type: 'select', options: ['VILLAGE', 'RW', 'RT'].map((value) => ({ label: value, value })) },
        { name: 'publishedAt', label: 'Tanggal terbit', type: 'date' }
      ]}
    />
  );
}

export const AnnouncementCreateEditPage = AnnouncementListPage;

export function AnnouncementDetailPage() {
  return <DetailPage title="Detail Pengumuman" endpoint="/announcements" />;
}
