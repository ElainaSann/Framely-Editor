import { Project, MediaItem, TimelineClip, TextOverlay } from '../types';

const DB_NAME = 'FramelyDB';
const DB_VERSION = 1;
const PROJECTS_STORE = 'projects';
const MEDIA_STORE = 'media';
const CLIPS_STORE = 'clips';
const TEXT_STORE = 'textOverlays';

let db: IDBDatabase;

export const initDatabase = async (): Promise<void> => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      db = request.result;
      resolve();
    };

    request.onupgradeneeded = (event) => {
      const database = (event.target as IDBOpenDBRequest).result;

      if (!database.objectStoreNames.contains(PROJECTS_STORE)) {
        database.createObjectStore(PROJECTS_STORE, { keyPath: 'id' });
      }

      if (!database.objectStoreNames.contains(MEDIA_STORE)) {
        database.createObjectStore(MEDIA_STORE, { keyPath: 'id' });
      }

      if (!database.objectStoreNames.contains(CLIPS_STORE)) {
        database.createObjectStore(CLIPS_STORE, { keyPath: 'id' });
      }

      if (!database.objectStoreNames.contains(TEXT_STORE)) {
        database.createObjectStore(TEXT_STORE, { keyPath: 'id' });
      }
    };
  });
};

export const saveProject = async (project: Project): Promise<void> => {
  const transaction = db.transaction([PROJECTS_STORE], 'readwrite');
  const store = transaction.objectStore(PROJECTS_STORE);
  return new Promise((resolve, reject) => {
    const request = store.put(project);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
};

export const getProject = async (id: string): Promise<Project | null> => {
  const transaction = db.transaction([PROJECTS_STORE], 'readonly');
  const store = transaction.objectStore(PROJECTS_STORE);
  return new Promise((resolve, reject) => {
    const request = store.get(id);
    request.onsuccess = () => resolve(request.result || null);
    request.onerror = () => reject(request.error);
  });
};

export const getAllProjects = async (): Promise<Project[]> => {
  const transaction = db.transaction([PROJECTS_STORE], 'readonly');
  const store = transaction.objectStore(PROJECTS_STORE);
  return new Promise((resolve, reject) => {
    const request = store.getAll();
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
};

export const deleteProject = async (id: string): Promise<void> => {
  const transaction = db.transaction([PROJECTS_STORE, MEDIA_STORE, CLIPS_STORE, TEXT_STORE], 'readwrite');

  return new Promise((resolve, reject) => {
    transaction.objectStore(PROJECTS_STORE).delete(id);
    transaction.objectStore(MEDIA_STORE).delete(id);
    transaction.objectStore(CLIPS_STORE).delete(id);
    transaction.objectStore(TEXT_STORE).delete(id);

    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
  });
};

export const saveMedia = async (projectId: string, media: MediaItem): Promise<void> => {
  const transaction = db.transaction([MEDIA_STORE], 'readwrite');
  const store = transaction.objectStore(MEDIA_STORE);
  const data = { ...media, projectId };
  return new Promise((resolve, reject) => {
    const request = store.put(data);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
};

export const getProjectMedia = async (projectId: string): Promise<MediaItem[]> => {
  const transaction = db.transaction([MEDIA_STORE], 'readonly');
  const store = transaction.objectStore(MEDIA_STORE);
  return new Promise((resolve, reject) => {
    const request = store.getAll();
    request.onsuccess = () => {
      const results = request.result.filter((item: any) => item.projectId === projectId);
      resolve(results);
    };
    request.onerror = () => reject(request.error);
  });
};

export const deleteMedia = async (id: string): Promise<void> => {
  const transaction = db.transaction([MEDIA_STORE], 'readwrite');
  const store = transaction.objectStore(MEDIA_STORE);
  return new Promise((resolve, reject) => {
    const request = store.delete(id);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
};

export const saveClips = async (projectId: string, clips: TimelineClip[]): Promise<void> => {
  const transaction = db.transaction([CLIPS_STORE], 'readwrite');
  const store = transaction.objectStore(CLIPS_STORE);

  return new Promise((resolve, reject) => {
    store.clear();
    clips.forEach(clip => {
      store.put({ ...clip, projectId });
    });

    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
  });
};

export const getProjectClips = async (projectId: string): Promise<TimelineClip[]> => {
  const transaction = db.transaction([CLIPS_STORE], 'readonly');
  const store = transaction.objectStore(CLIPS_STORE);
  return new Promise((resolve, reject) => {
    const request = store.getAll();
    request.onsuccess = () => {
      const results = request.result.filter((item: any) => item.projectId === projectId);
      resolve(results);
    };
    request.onerror = () => reject(request.error);
  });
};

export const saveTextOverlays = async (projectId: string, overlays: TextOverlay[]): Promise<void> => {
  const transaction = db.transaction([TEXT_STORE], 'readwrite');
  const store = transaction.objectStore(TEXT_STORE);

  return new Promise((resolve, reject) => {
    store.clear();
    overlays.forEach(overlay => {
      store.put({ ...overlay, projectId });
    });

    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
  });
};

export const getProjectTextOverlays = async (projectId: string): Promise<TextOverlay[]> => {
  const transaction = db.transaction([TEXT_STORE], 'readonly');
  const store = transaction.objectStore(TEXT_STORE);
  return new Promise((resolve, reject) => {
    const request = store.getAll();
    request.onsuccess = () => {
      const results = request.result.filter((item: any) => item.projectId === projectId);
      resolve(results);
    };
    request.onerror = () => reject(request.error);
  });
};
