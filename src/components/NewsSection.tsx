import { useState } from 'react';
import { Calendar, Edit, Trash2, Plus } from 'lucide-react';

interface NewsItem {
  id: string;
  title: string;
  content: string;
  date: string;
  image?: string;
  published: boolean;
}

interface NewsSectionProps {
  isAdmin?: boolean;
}

const NewsSection = ({ isAdmin = false }: NewsSectionProps) => {
  const [news, setNews] = useState<NewsItem[]>([
    {
      id: '1',
      title: 'Nuovo Album in Arrivo!',
      content: 'Sto lavorando al mio nuovo album che uscirà quest estate. Restate sintonizzati per maggiori dettagli!',
      date: '2026-01-15',
      published: true
    },
    {
      id: '2',
      title: 'Concerto a Berlino',
      content: 'Il prossimo mese sarò a Berlino per un concerto speciale. Non mancate!',
      date: '2026-01-10',
      published: true
    }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [editingNews, setEditingNews] = useState<NewsItem | null>(null);

  const publishedNews = news.filter(item => item.published);

  const handleEdit = (newsItem: NewsItem) => {
    setEditingNews(newsItem);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Sei sicuro di voler eliminare questa news?')) {
      setNews(prev => prev.filter(item => item.id !== id));
    }
  };

  const handleSave = (newsData: Omit<NewsItem, 'id'>) => {
    if (editingNews) {
      setNews(prev => prev.map(item => 
        item.id === editingNews.id 
          ? { ...newsData, id: editingNews.id }
          : item
      ));
    } else {
      const newNews: NewsItem = {
        ...newsData,
        id: Date.now().toString()
      };
      setNews(prev => [newNews, ...prev]);
    }
    setShowForm(false);
    setEditingNews(null);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingNews(null);
  };

  if (showForm) {
    return (
      <NewsForm 
        news={editingNews}
        onSave={handleSave}
        onCancel={handleCancel}
      />
    );
  }

  return (
    <section className="py-16 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-3xl font-bold text-white">News & Aggiornamenti</h2>
          {isAdmin && (
            <button
              onClick={() => setShowForm(true)}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-amber-600 hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500"
            >
              <Plus className="w-4 h-4 mr-2" />
              Nuova News
            </button>
          )}
        </div>

        <div className="space-y-8">
          {publishedNews.map((item) => (
            <article key={item.id} className="bg-gray-800 rounded-lg p-6 shadow-lg">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                {isAdmin && (
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEdit(item)}
                      className="text-gray-400 hover:text-white transition-colors"
                      aria-label="Modifica"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="text-gray-400 hover:text-red-500 transition-colors"
                      aria-label="Elimina"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
              
              <p className="text-gray-300 mb-4 leading-relaxed">{item.content}</p>
              
              <div className="flex items-center text-sm text-gray-400">
                <Calendar className="w-4 h-4 mr-2" />
                <span>{new Date(item.date).toLocaleDateString('it-IT')}</span>
              </div>
            </article>
          ))}
          
          {publishedNews.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-400">Nessuna news disponibile al momento.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

interface NewsFormProps {
  news?: NewsItem | null;
  onSave: (news: Omit<NewsItem, 'id'>) => void;
  onCancel: () => void;
}

const NewsForm = ({ news, onSave, onCancel }: NewsFormProps) => {
  const [formData, setFormData] = useState({
    title: news?.title || '',
    content: news?.content || '',
    date: news?.date || new Date().toISOString().split('T')[0],
    published: news?.published ?? true
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.title && formData.content) {
      onSave(formData);
    }
  };

  return (
    <section className="py-16 bg-gray-900 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-white mb-8">
          {news ? 'Modifica News' : 'Nuova News'}
        </h2>
        
        <form onSubmit={handleSubmit} className="bg-gray-800 rounded-lg p-6 shadow-lg">
          <div className="mb-6">
            <label htmlFor="title" className="block text-sm font-medium text-white mb-2">
              Titolo
            </label>
            <input
              type="text"
              id="title"
              value={formData.title}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
              required
            />
          </div>
          
          <div className="mb-6">
            <label htmlFor="content" className="block text-sm font-medium text-white mb-2">
              Contenuto
            </label>
            <textarea
              id="content"
              rows={6}
              value={formData.content}
              onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
              required
            />
          </div>
          
          <div className="mb-6">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={formData.published}
                onChange={(e) => setFormData(prev => ({ ...prev, published: e.target.checked }))}
                className="mr-2 rounded"
              />
              <span className="text-white">Pubblica subito</span>
            </label>
          </div>
          
          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 border border-gray-600 text-gray-300 rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              Annulla
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-amber-600 text-white rounded-md hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              {news ? 'Aggiorna' : 'Pubblica'}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default NewsSection;