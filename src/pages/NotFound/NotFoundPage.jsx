import Button from '../../components/common/Button.jsx';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';

function NotFoundPage() {
  useDocumentTitle('Страница не найдена');

  return (
    <section className="not-found">
      <div className="code-404" aria-hidden="true">
        404
      </div>
      <h1>Страница не найдена</h1>
      <p className="muted">Такой страницы нет. Возможно, ссылка устарела или в адресе опечатка.</p>
      <Button to="/" size="large">
        На главную
      </Button>
    </section>
  );
}

export default NotFoundPage;
