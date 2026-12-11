# Substitute color vars in PROMPT var.
setopt prompt_subst

PROMPT='%D{%m/%d %H:%M} %{$fg[magenta]%}%n%{$reset_color%}@%{$fg[yellow]%}$(hostname -s) ${$(git_prompt_info)%.}❯ '
TMOUT=60
TRAPALRM() {
  zle reset-prompt
}

# Returns the current directory, the branch name and its status using colored
# dots as indicator.
function git_prompt_info() {
  local dir="${${(%):-%~}//\%/%%}"
  local dir_color="%{$fg_bold[green]%}"
  local s="$(git --no-optional-locks status --short --branch --porcelain 2> /dev/null)"
  [ "$s" = '' ] && echo "$dir_color$dir%{$reset_color%} \n." && return
  local sha="$(git rev-parse --short HEAD 2> /dev/null)"
  local first_line="$(head -n1 <<< $s)"
  local branch="$(<<< "$first_line" | awk -F '## |\\.\\.\\.' '{print $2}')"
  local ahead="$(sed -e '/ahead/!d' -e 's/.*ahead \([0-9]*\).*/+\1/' <<< $first_line)"
  local behind="$(sed -e '/behind/!d' -e 's/.*behind \([0-9]*\).*/-\1/' <<< $first_line)"
  local gone="$(sed -e '/\[gone\]$/!d' -e 's/.*/⏏︎/' <<< $first_line)"
  local staged="$(awk '/^[MDA]. / { print "•"; exit }' <<< $s)"
  local modified="$(awk '/^.[MD] / { print "•"; exit }' <<< $s)"
  local untracked="$(awk '/^\?\? / { print "•"; exit }' <<< $s)"
  local conflict="$(awk '/^UU / { print "•"; exit }' <<< $s)"
  local branch_color="%{$fg_bold[blue]%}"
  local label="${${branch//\//-}//\%/%%}"
  local head="$branch_color%{$branch%}%{$reset_color%} "
  if [[ "$dir" == *@"$label"(|/*) ]]; then
    local pre="${dir%%@"$label"(|/*)}"
    dir="$pre@$branch_color$label$dir_color${dir#"$pre@$label"}"
    head=""
  fi
  echo "$dir_color$dir%{$reset_color%} $head%{$fg[yellow]%}$sha%{$fg[green]%} $ahead%{$fg[red]%}$behind%{$fg_bold[white]%}$gone%{$reset_color%}\n%{$fg[green]%}$staged%{$fg[red]%}$modified%{$fg[yellow]%}$untracked%{$fg[blue]%}$conflict%{$reset_color%}";
}
