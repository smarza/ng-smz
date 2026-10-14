import { SmzCommentsDetails } from '../../../modules/smz-comments/models/comments-details';
import { CreateComment } from '../../../modules/smz-comments/models/create-comment';
import { SmzUiTreeNode } from '@ngx-smz/ui-kit';


export namespace CommentsUiActions
{
    export class LoadAll {
      public static readonly type = '[Comments API] Load All';
      constructor(public orderId: string, public forceUpdate: boolean = false, public loaderOverride: boolean = false) { }
    }

    export class LoadAllSuccess {
      public static readonly type = '[Comments API] Load All Success';
      constructor(public orderId: string, public items: SmzUiTreeNode<SmzCommentsDetails>[]) {}
    }

    export class Create {
      public static readonly type = '[Comments API] Create';
      constructor(public creation: CreateComment, public loaderOverride: boolean = false) { }
    }

    export class CreateSuccess {
      public static readonly type = '[Comments API] Create Success';
      constructor(public orderId: string, public items: SmzUiTreeNode<SmzCommentsDetails>[]) {}
    }
}
