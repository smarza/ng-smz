import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { of } from 'rxjs';
import { CreateComment } from '@ngx-smz/core';
import { COMMENTS_DEMO_ENDPOINT, COMMENTS_DEMO_ENTITY_IDS } from './comments-demo.config';

interface CommentsDemoNodeData {
  username: string;
  displayName: string;
  avatar: string;
  date: Date;
}

interface CommentsDemoNode {
  key: string;
  label: string;
  data: CommentsDemoNodeData;
  children?: CommentsDemoNode[];
}

function createAvatarUrl(seed: string): string {
  return `https://i.pravatar.cc/80?u=${encodeURIComponent(seed)}`;
}

function createNode(
  key: string,
  displayName: string,
  username: string,
  label: string,
  date: Date,
  children: CommentsDemoNode[] = [],
): CommentsDemoNode {
  return {
    key,
    label,
    data: {
      username,
      displayName,
      avatar: createAvatarUrl(username),
      date,
    },
    children,
  };
}

function cloneNodes(nodes: CommentsDemoNode[]): CommentsDemoNode[] {
  return nodes.map((node) => ({
    ...node,
    data: { ...node.data, date: new Date(node.data.date) },
    children: node.children != null ? cloneNodes(node.children) : [],
  }));
}

function findNodeByKey(
  nodes: CommentsDemoNode[],
  key: string,
): CommentsDemoNode | null {
  for (const node of nodes) {
    if (node.key === key) {
      return node;
    }

    if (node.children != null && node.children.length > 0) {
      const nestedNode = findNodeByKey(node.children, key);

      if (nestedNode != null) {
        return nestedNode;
      }
    }
  }

  return null;
}

function createIdentifier(): string {
  return `comment-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
}

const INITIAL_BASIC_COMMENTS: CommentsDemoNode[] = [
  createNode(
    'comment-1',
    'Ana Souza',
    'ana.souza',
    '<p>Ótimo exemplo do módulo de comentários. Dá para criar e responder em árvore.</p>',
    new Date(Date.now() - 1000 * 60 * 60 * 5),
    [
      createNode(
        'comment-1-1',
        'Bruno Lima',
        'bruno.lima',
        '<p>Concordo. O builder deixa a configuração bem simples.</p>',
        new Date(Date.now() - 1000 * 60 * 60 * 2),
      ),
    ],
  ),
  createNode(
    'comment-2',
    'Carla Mendes',
    'carla.mendes',
    '<p>Neste demo os dados vêm de um interceptor HTTP local — sem backend.</p>',
    new Date(Date.now() - 1000 * 60 * 30),
  ),
];

const INITIAL_NO_REPLIES_COMMENTS: CommentsDemoNode[] = [
  createNode(
    'comment-nr-1',
    'Diego Alves',
    'diego.alves',
    '<p>Respostas desabilitadas com <code>disableResponse()</code>.</p>',
    new Date(Date.now() - 1000 * 60 * 90),
  ),
];

const INITIAL_ENGLISH_COMMENTS: CommentsDemoNode[] = [
  createNode(
    'comment-en-1',
    'Emily Clark',
    'emily.clark',
    '<p>Locale set to <code>en-US</code> via <code>setLocale()</code>.</p>',
    new Date(Date.now() - 1000 * 60 * 45),
  ),
];

const commentsByEntityId: Record<string, CommentsDemoNode[]> = {
  [COMMENTS_DEMO_ENTITY_IDS.basic]: cloneNodes(INITIAL_BASIC_COMMENTS),
  [COMMENTS_DEMO_ENTITY_IDS.noReplies]: cloneNodes(INITIAL_NO_REPLIES_COMMENTS),
  [COMMENTS_DEMO_ENTITY_IDS.english]: cloneNodes(INITIAL_ENGLISH_COMMENTS),
  [COMMENTS_DEMO_ENTITY_IDS.manualLoad]: [],
};

function isCommentsDemoRequest(url: string): boolean {
  return url.includes(COMMENTS_DEMO_ENDPOINT);
}

/**
 * Intercepta chamadas a api/comments do demo e devolve árvores em memória.
 */
export const commentsDemoInterceptor: HttpInterceptorFn = (request, next) => {
  if (!isCommentsDemoRequest(request.url)) {
    return next(request);
  }

  if (request.method === 'GET') {
    const entityId = request.url.split('/').pop() ?? '';
    const items = commentsByEntityId[entityId] ?? [];

    return of(new HttpResponse({ status: 200, body: cloneNodes(items) }));
  }

  if (request.method === 'POST') {
    const payload = request.body as CreateComment;
    const entityId = payload.entityId;
    const existingItems = commentsByEntityId[entityId] ?? [];
    const tree = cloneNodes(existingItems);

    const createdNode = createNode(
      createIdentifier(),
      'Você (demo)',
      'demo.user',
      payload.comment,
      new Date(),
    );

    const hasParentId =
      payload.parentId != null && String(payload.parentId).length > 0;

    if (hasParentId) {
      const parentNode = findNodeByKey(tree, String(payload.parentId));

      if (parentNode != null) {
        parentNode.children = [...(parentNode.children ?? []), createdNode];
      }
      else {
        tree.unshift(createdNode);
      }
    }
    else {
      tree.unshift(createdNode);
    }

    commentsByEntityId[entityId] = tree;

    return of(new HttpResponse({ status: 200, body: cloneNodes(tree) }));
  }

  return next(request);
};
