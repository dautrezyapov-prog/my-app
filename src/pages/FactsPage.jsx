import CatFactsPanel from '../components/CatFactsPanel.jsx'
import requireAuth from '../hocs/requireAuth.jsx'

/**
 * Демонстрация HOC: одна и та же панель CatFactsPanel (уже завёрнутая
 * в withPanel) переиспользуется здесь со своими title/subtitle,
 * а requireAuth закрывает страницу от гостей.
 */
function FactsContent() {
  return <CatFactsPanel title="Факты о котах" subtitle="Нажмите кнопку — Redux сходит в API и покажет результат в плашке." />
}

const FactsPage = requireAuth(FactsContent, { name: 'FactsPage' })

export default FactsPage
