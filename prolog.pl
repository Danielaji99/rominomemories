% Facts - Parent relationships
parent(pam, bob).
parent(tom, bob).
parent(pam, liz).
parent(tom, liz).
parent(bob, ann).
parent(bob, pat).

% Facts - Gender
male(tom).
male(bob).
female(pam).
female(liz).
female(ann).
female(pat).

% Rules - Derived relationships

% Mother relationship
mother(X, Y) :- parent(X, Y), female(X).

% Father relationship
father(X, Y) :- parent(X, Y), male(X).

% Child relationship
child(X, Y) :- parent(Y, X).

% Sibling relationship
sibling(X, Y) :-
    parent(Z, X),
    parent(Z, Y),
    X \== Y.

% Brother relationship (full brothers - same mother and father)
brother(X, Y) :-
    male(X),
    male(Y),
    parent(Father, X),
    parent(Father, Y),
    male(Father),
    parent(Mother, X),
    parent(Mother, Y),
    female(Mother),
    X \== Y.

% Sister relationship (full sisters - same mother and father)
sister(X, Y) :-
    female(X),
    female(Y),
    parent(Father, X),
    parent(Father, Y),
    male(Father),
    parent(Mother, X),
    parent(Mother, Y),
    female(Mother),
    X \== Y.

% Grandparent relationship
grandparent(X, Y) :-
    parent(X, Z),
    parent(Z, Y).

% Grandmother relationship
grandmother(X, Y) :-
    grandparent(X, Y),
    female(X).

% Grandfather relationship
grandfather(X, Y) :-
    grandparent(X, Y),
    male(X).

% Grandchild relationship
grandchild(X, Y) :-
    grandparent(Y, X).

% Uncle relationship
uncle(X, Y) :-
    brother(X, Z),
    parent(Z, Y).

% Aunt relationship
aunt(X, Y) :-
    sister(X, Z),
    parent(Z, Y).
