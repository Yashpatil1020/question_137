var connect = function(root) {
    if(root===null){
        return null;
    }
    var dfs=function(node){
        if(node === null || node.left === null){
            return;
        }
        node.left.next=node.right;
        if(node.next!==null){
            node.right.next=node.next.left;
        }
        dfs(node.left);
        dfs(node.right);
    }
    dfs(root);
    return root;
};