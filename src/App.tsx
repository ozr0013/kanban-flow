import { BoardProvider } from './context/BoardContext';
import Layout from './components/Layout';
import Header from './components/Header';
import Board from './components/Board';
import AddTaskModal from './components/AddTaskModal';
import TaskDetail from './components/TaskDetail';

export default function App() {
  return (
    <BoardProvider>
      <Layout>
        <Header />
        <Board />
        <AddTaskModal />
        <TaskDetail />
      </Layout>
    </BoardProvider>
  );
}
