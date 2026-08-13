-- Relational Database Schema for HH Goa 2026 ID Card Generator

CREATE TABLE IF NOT EXISTS builder_classes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL UNIQUE,
    description TEXT NOT NULL,
    icon TEXT NOT NULL,
    badge_color TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS badges (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_name TEXT NOT NULL,
    tech_stack TEXT NOT NULL,
    builder_class_id INTEGER NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (builder_class_id) REFERENCES builder_classes (id) ON DELETE CASCADE
);

-- Seed Builder Classes
INSERT OR IGNORE INTO builder_classes (id, title, description, icon, badge_color) VALUES
(1, 'Code Wizard', 'Master of elegant abstractions & clean algorithms', '🧙‍♂️', '#FF007F'),
(2, 'Pixel Pusher', 'Sculptor of hyper-polished UI & fluid micro-interactions', '🎨', '#F6D040'),
(3, 'Data Paladin', 'Guardian of low-latency streams & relational truths', '🛡️', '#116839'),
(4, 'AI Alchemist', 'Transmuter of raw neural weights into autonomous agents', '⚡', '#FF007F'),
(5, 'Kernel Architect', 'Weaver of bare-metal performance & zero-copy IO', '⚙️', '#171717'),
(6, 'Web3 Nomad', 'Voyager of decentralized consensus & cryptographic proofs', '🌐', '#116839'),
(7, 'Fullstack Berserker', 'Destroyer of tech debt from DOM to DB', '⚔️', '#FF007F'),
(8, 'Prompt Sorcerer', 'Commander of multimodal models & generative magic', '🔮', '#F6D040');
