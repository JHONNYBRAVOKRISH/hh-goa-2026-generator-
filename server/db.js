import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbFilePath = path.join(__dirname, 'hh_goa_2026.json');

// Default relational database seed data
const initialData = {
  builder_classes: [
    { id: 1, title: 'Code Wizard', description: 'Master of elegant abstractions & clean algorithms', icon: '🧙‍♂️', badge_color: '#FF007F' },
    { id: 2, title: 'Pixel Pusher', description: 'Sculptor of hyper-polished UI & fluid micro-interactions', icon: '🎨', badge_color: '#F6D040' },
    { id: 3, title: 'Data Paladin', description: 'Guardian of low-latency streams & relational truths', icon: '🛡️', badge_color: '#116839' },
    { id: 4, title: 'AI Alchemist', description: 'Transmuter of raw neural weights into autonomous agents', icon: '⚡', badge_color: '#FF007F' },
    { id: 5, title: 'Kernel Architect', description: 'Weaver of bare-metal performance & zero-copy IO', icon: '⚙️', badge_color: '#171717' },
    { id: 6, title: 'Web3 Nomad', description: 'Voyager of decentralized consensus & cryptographic proofs', icon: '🌐', badge_color: '#116839' },
    { id: 7, title: 'Fullstack Berserker', description: 'Destroyer of tech debt from DOM to DB', icon: '⚔️', badge_color: '#FF007F' },
    { id: 8, title: 'Prompt Sorcerer', description: 'Commander of multimodal models & generative magic', icon: '🔮', badge_color: '#F6D040' }
  ],
  badges: [
    { id: 1, user_name: 'Alex Rivera', tech_stack: 'React • Node.js • Rust', builder_class_id: 1, created_at: new Date().toISOString() },
    { id: 2, user_name: 'Maya Patel', tech_stack: 'Python • PyTorch • Next.js', builder_class_id: 4, created_at: new Date().toISOString() },
    { id: 3, user_name: 'David Chen', tech_stack: 'PostgreSQL • Go • Kafka', builder_class_id: 3, created_at: new Date().toISOString() },
    { id: 4, user_name: 'Sarah Jenkins', tech_stack: 'Three.js • WebGL • Tailwind', builder_class_id: 2, created_at: new Date().toISOString() }
  ]
};

// Load or initialize DB state
let dbData = { ...initialData };

function loadDb() {
  try {
    if (fs.existsSync(dbFilePath)) {
      const content = fs.readFileSync(dbFilePath, 'utf8');
      dbData = JSON.parse(content);
    } else {
      saveDb();
    }
  } catch (e) {
    console.warn('Error reading db file, resetting:', e.message);
    dbData = { ...initialData };
  }
}

function saveDb() {
  try {
    fs.writeFileSync(dbFilePath, JSON.stringify(dbData, null, 2), 'utf8');
  } catch (e) {
    console.error('Error saving db file:', e.message);
  }
}

loadDb();

// Relational DB Interface mimicking prepared SQL statements
const db = {
  prepare(sql) {
    const cleanSql = sql.trim().replace(/\s+/g, ' ');

    if (cleanSql.includes('SELECT * FROM builder_classes')) {
      return {
        all: () => dbData.builder_classes,
        get: (id) => dbData.builder_classes.find(c => c.id === Number(id))
      };
    }

    if (cleanSql.includes('INSERT INTO badges')) {
      return {
        run: (name, stack, classId) => {
          const nextId = dbData.badges.length > 0 ? Math.max(...dbData.badges.map(b => b.id)) + 1 : 1;
          const newBadge = {
            id: nextId,
            user_name: name,
            tech_stack: stack,
            builder_class_id: Number(classId),
            created_at: new Date().toISOString()
          };
          dbData.badges.push(newBadge);
          saveDb();
          return { lastInsertRowid: nextId };
        }
      };
    }

    if (cleanSql.includes('SELECT b.id, b.user_name')) {
      return {
        all: () => {
          return dbData.badges
            .slice()
            .reverse()
            .slice(0, 12)
            .map(b => {
              const cls = dbData.builder_classes.find(c => c.id === b.builder_class_id) || dbData.builder_classes[0];
              return {
                id: b.id,
                user_name: b.user_name,
                tech_stack: b.tech_stack,
                created_at: b.created_at,
                class_title: cls.title,
                class_icon: cls.icon,
                class_color: cls.badge_color
              };
            });
        }
      };
    }

    return {
      all: () => [],
      get: () => null,
      run: () => ({ lastInsertRowid: 1 })
    };
  }
};

export default db;
