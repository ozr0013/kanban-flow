import { COLUMN_CONFIG } from '../utils/constants';
import Column from './Column';

export default function Board() {
  return (
    <div className="flex-1 overflow-x-auto p-6">
      <div className="flex gap-5 min-h-0 h-full">
        {COLUMN_CONFIG.map((column) => (
          <Column key={column.id} id={column.id} title={column.title} />
        ))}
      </div>
    </div>
  );
}
